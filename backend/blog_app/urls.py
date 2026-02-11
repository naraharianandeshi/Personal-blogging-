"""
Blog app API URLs.
"""
from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView

from . import views

urlpatterns = [
    # Auth
    path('auth/login/', views.CustomTokenObtainPairView.as_view()),
    path('auth/refresh/', TokenRefreshView.as_view()),
    path('auth/register/', views.RegisterView.as_view()),
    path('auth/me/', views.me),

    # Posts
    path('posts/', views.PostListCreateView.as_view()),
    path('posts/<slug:slug>/', views.PostDetailView.as_view()),
    path('posts/<slug:slug>/save/', views.save_post),

    # User
    path('users/me/', views.me),
    path('users/me/posts/', views.my_posts),
    path('users/me/saved/', views.saved_posts),
    path('users/me/feed/', views.feed),
    path('users/me/profile/', views.update_profile),
    path('users/<str:username>/', views.user_profile),
    path('users/<str:username>/posts/', views.user_posts),
    path('users/<int:user_id>/follow/', views.follow_user),

    # Contact
    path('contact/', views.ContactMessageView.as_view()),
]
