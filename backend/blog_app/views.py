"""
REST API views for Blog Community.
"""
from rest_framework import generics, status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.response import Response
from rest_framework_simplejwt.views import TokenObtainPairView
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from django.contrib.auth.models import User
from django.shortcuts import get_object_or_404

from .models import Post, Follow, SavedPost, UserProfile, ContactMessage
from .serializers import (
    UserSerializer,
    UserMinimalSerializer,
    RegisterSerializer,
    PostListSerializer,
    PostDetailSerializer,
    PostCreateSerializer,
    UserProfileSerializer,
    ContactMessageSerializer,
)


class CustomTokenObtainPairSerializer(TokenObtainPairSerializer):
    def validate(self, attrs):
        data = super().validate(attrs)
        data['user'] = UserSerializer(self.user).data
        return data


class CustomTokenObtainPairView(TokenObtainPairView):
    serializer_class = CustomTokenObtainPairSerializer


class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    permission_classes = [AllowAny]
    serializer_class = RegisterSerializer

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()
        from rest_framework_simplejwt.tokens import RefreshToken
        refresh = RefreshToken.for_user(user)
        return Response({
            'user': UserSerializer(user).data,
            'refresh': str(refresh),
            'access': str(refresh.access_token),
        }, status=status.HTTP_201_CREATED)


class PostListCreateView(generics.ListCreateAPIView):
    def get_queryset(self):
        return Post.objects.filter(published=True).select_related('author')

    def get_serializer_class(self):
        if self.request.method == 'POST':
            return PostCreateSerializer
        return PostListSerializer

    def get_permissions(self):
        if self.request.method == 'GET':
            return [AllowAny()]
        return [IsAuthenticated()]

    def perform_create(self, serializer):
        serializer.save(author=self.request.user)


class PostDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Post.objects.all()
    lookup_field = 'slug'

    def get_serializer_class(self):
        if self.request.method in ['PUT', 'PATCH']:
            return PostCreateSerializer
        return PostDetailSerializer

    def get_permissions(self):
        if self.request.method == 'GET':
            return [AllowAny()]
        return [IsAuthenticated()]

    def get_queryset(self):
        qs = Post.objects.select_related('author')
        if self.request.method == 'GET':
            # Allow authors to see their own drafts
            if self.request.user.is_authenticated:
                from django.db.models import Q
                return qs.filter(Q(published=True) | Q(author=self.request.user))
            return qs.filter(published=True)
        return qs

    def check_object_permissions(self, request, obj):
        if request.method in ['PUT', 'PATCH', 'DELETE'] and obj.author != request.user:
            self.permission_denied(request)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def save_post(request, slug):
    post = get_object_or_404(Post, slug=slug, published=True)
    saved, created = SavedPost.objects.get_or_create(user=request.user, post=post)
    if not created:
        saved.delete()
        return Response({'saved': False})
    return Response({'saved': True})


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def follow_user(request, user_id):
    target = get_object_or_404(User, id=user_id)
    if target == request.user:
        return Response({'error': 'Cannot follow yourself'}, status=400)
    follow, created = Follow.objects.get_or_create(follower=request.user, following=target)
    if not created:
        follow.delete()
        return Response({'following': False})
    return Response({'following': True})


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def me(request):
    return Response(UserSerializer(request.user).data)


@api_view(['GET'])
def user_profile(request, username):
    user = get_object_or_404(User, username=username)
    serializer = UserSerializer(user)
    data = serializer.data
    if request.user.is_authenticated:
        data['is_following'] = Follow.objects.filter(
            follower=request.user, following=user
        ).exists()
    else:
        data['is_following'] = False
    return Response(data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def my_posts(request):
    posts = Post.objects.filter(author=request.user).order_by('-created_at')
    serializer = PostListSerializer(posts, many=True, context={'request': request})
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def saved_posts(request):
    posts = Post.objects.filter(saved_by__user=request.user, published=True).order_by('-savedpost__created_at')
    serializer = PostListSerializer(posts, many=True, context={'request': request})
    return Response(serializer.data)


@api_view(['GET'])
def user_posts(request, username):
    user = get_object_or_404(User, username=username)
    posts = Post.objects.filter(author=user, published=True).order_by('-created_at')
    serializer = PostListSerializer(posts, many=True, context={'request': request})
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def feed(request):
    following = Follow.objects.filter(follower=request.user).values_list('following', flat=True)
    posts = Post.objects.filter(author__in=following, published=True).order_by('-created_at')
    serializer = PostListSerializer(posts, many=True, context={'request': request})
    return Response(serializer.data)


@api_view(['PATCH'])
@permission_classes([IsAuthenticated])
def update_profile(request):
    profile = get_object_or_404(UserProfile, user=request.user)
    serializer = UserProfileSerializer(profile, data=request.data, partial=True)
    serializer.is_valid(raise_exception=True)
    serializer.save()
    return Response(UserSerializer(request.user).data)


class ContactMessageView(generics.CreateAPIView):
    queryset = ContactMessage.objects.all()
    permission_classes = [AllowAny]
    serializer_class = ContactMessageSerializer
