"""
Create 10 dummy creators with 10 posts on different topics.
"""
from django.core.management.base import BaseCommand
from django.contrib.auth.models import User
from blog_app.models import UserProfile, Post


DUMMY_CREATORS = [
    {
        "username": "geopolitics_anna",
        "email": "anna@example.com",
        "first_name": "Anna",
        "last_name": "Vance",
        "password": "dummy123",
        "bio": "Foreign policy analyst. Writing about global affairs and international relations.",
        "post": {
            "title": "The Shifting Balance of Power in the Indo-Pacific",
            "excerpt": "Understanding how regional dynamics are reshaping global politics in the 21st century.",
            "content": """The Indo-Pacific region has emerged as the central theatre of geopolitical competition in our times. With rising powers, longstanding alliances, and new economic corridors, the balance of power is shifting in ways that will define the next decades.

From the South China Sea to the Indian Ocean, nations are recalibrating their strategic priorities. Trade routes, military presence, and diplomatic partnerships are all being renegotiated against a backdrop of technological advancement and climate concerns.

What does this mean for smaller nations caught between major powers? The answer lies in multilateralism, economic resilience, and careful diplomacy. The rules-based order, though under stress, remains the best framework for managing these transitions.""",
        },
    },
    {
        "username": "maths_manoj",
        "email": "manoj@example.com",
        "first_name": "Manoj",
        "last_name": "Kumar",
        "password": "dummy123",
        "bio": "Mathematics professor. Making abstract concepts accessible to everyone.",
        "post": {
            "title": "Why Prime Numbers Still Mystify Mathematicians",
            "excerpt": "Exploring the enduring fascination and unsolved mysteries of prime numbers.",
            "content": """Prime numbers—those divisible only by 1 and themselves—have fascinated mathematicians for millennia. From Euclid's proof of their infinitude to the Riemann Hypothesis, primes sit at the heart of number theory.

Yet despite centuries of study, basic questions remain unanswered. The Twin Prime Conjecture, Goldbach's Conjecture, and the distribution of primes continue to challenge the brightest minds. Why are primes so irregular, yet follow subtle statistical patterns?

In cryptography, primes protect our digital lives. The difficulty of factoring large semiprimes underpins RSA encryption. As quantum computing advances, the race between cryptographers and code-breakers intensifies. The humble prime, it seems, will shape our technological future.""",
        },
    },
    {
        "username": "travel_sophie",
        "email": "sophie@example.com",
        "first_name": "Sophie",
        "last_name": "Chen",
        "password": "dummy123",
        "bio": "Solo traveler. 47 countries and counting. Slow travel advocate.",
        "post": {
            "title": "Why I Spent a Month in One Small Town in Portugal",
            "excerpt": "Slow travel taught me more than a dozen cities ever could.",
            "content": """We live in an age of checklist travel—see the top 10 attractions, snap the photo, move on. I used to travel that way until exhaustion and emptiness caught up with me. So I tried something different: one month in a small coastal town in the Alentejo region of Portugal.

I learned the barista's name. I knew when the fisherman's boat would return. I watched the seasons shift in the same square. The town became a place I understood, not just visited.

Slow travel isn't about laziness—it's about depth. The connections you make, the rhythms you absorb, the layers you uncover. Sometimes the most profound journeys cover the least distance.""",
        },
    },
    {
        "username": "bike_marcus",
        "email": "marcus@example.com",
        "first_name": "Marcus",
        "last_name": "Weber",
        "password": "dummy123",
        "bio": "Cycling enthusiast. Long-distance rider. Bike mechanic by passion.",
        "post": {
            "title": "The Ultimate Guide to Your First Century Ride",
            "excerpt": "100 miles on two wheels—how to train, fuel, and survive your first century.",
            "content": """A century ride—100 miles in a day—sounds daunting, but with the right preparation, it's achievable for most cyclists. I've completed over twenty, and here's what I've learned.

Training: Build up gradually. If you can comfortably ride 50 miles, you can train for 100 in 6–8 weeks. Include one long ride per week, increasing by 10–15% each time. Don't neglect rest.

Nutrition: Eat before you're hungry, drink before you're thirsty. Aim for 60–90 grams of carbs per hour. Real food works—sandwiches, bananas, dates. Experiment in training.

The mental game: The last 20 miles are mostly in your head. Break the ride into chunks. Celebrate small victories. Remember why you started. You've got this.""",
        },
    },
    {
        "username": "t20_rahul",
        "email": "rahul@example.com",
        "first_name": "Rahul",
        "last_name": "Sharma",
        "password": "dummy123",
        "bio": "Cricket analyst. T20 specialist. IPL enthusiast.",
        "post": {
            "title": "How T20 Cricket Changed the Game Forever",
            "excerpt": "From test purists to global spectacle—the rise of the shortest format.",
            "content": """When the first T20 international was played in 2005, traditionalists groaned. Cricket, they said, was about patience, technique, and five-day narratives. Twenty overs? A gimmick.

Two decades later, T20 is the dominant format. The IPL has become one of the world's most valuable sports leagues. Batters invent shots that didn't exist. Bowlers develop variations at an unprecedented rate. The game has been reinvented.

But here's the twist: Test cricket has benefited. The skills honed in T20—aggressive running, innovative strokeplay, death bowling—have seeped into the longer format. The sport is richer for having both. Purists and modernists can finally agree: cricket has never been more exciting.""",
        },
    },
    {
        "username": "tech_elena",
        "email": "elena@example.com",
        "first_name": "Elena",
        "last_name": "Petrova",
        "password": "dummy123",
        "bio": "Software engineer. AI ethics advocate. Open source contributor.",
        "post": {
            "title": "AI Won't Replace Developers—But It Will Change Everything",
            "excerpt": "Why the future of programming is human-machine collaboration.",
            "content": """Every few months, a new AI tool claims to write code. Cue the panic: are developers obsolete? After two years of working alongside AI coding assistants, my answer is a firm no—but the job is transforming.

AI excels at boilerplate, refactoring, and suggesting solutions from patterns it's seen. It's a powerful pair programmer. But it doesn't understand requirements, navigate office politics, or make judgment calls under uncertainty. It doesn't know when to break the rules.

The developers who thrive will be those who leverage AI for speed while doubling down on the irreplaceable: creativity, communication, and systems thinking. The future isn't developers versus machines. It's developers with machines.""",
        },
    },
    {
        "username": "chef_marco",
        "email": "marco@example.com",
        "first_name": "Marco",
        "last_name": "Rossi",
        "password": "dummy123",
        "bio": "Home cook. Italian food purist. Pasta enthusiast.",
        "post": {
            "title": "The Secret to Perfect Homemade Pasta",
            "excerpt": "It's not the recipe—it's the touch. A guide to pasta that rivals nonna's.",
            "content": """Store-bought pasta is fine. But homemade? It's a different universe. The texture, the flavour, the satisfaction—nothing compares. And contrary to legend, you don't need an Italian grandmother to get it right.

The dough: 100g flour per egg. That's the ratio. Tipo 00 for silkiness, or semola for bite. Knead until smooth and elastic—about 10 minutes by hand. Rest for 30. That's it.

Rolling: A pasta machine helps, but a rolling pin works. Roll thin enough to see your hand through the dough. Cut, shape, cook in heavily salted boiling water for 2–3 minutes. Toss with a simple sauce. Taste. You'll never go back.""",
        },
    },
    {
        "username": "photo_yuki",
        "email": "yuki@example.com",
        "first_name": "Yuki",
        "last_name": "Tanaka",
        "password": "dummy123",
        "bio": "Street photographer. Tokyo-based. Film and digital.",
        "post": {
            "title": "Finding Light in Urban Chaos: Street Photography Tips",
            "excerpt": "How to capture compelling moments in crowded, messy cities.",
            "content": """Street photography thrives on contradiction: finding order in chaos, intimacy in crowds, beauty in the mundane. Cities are perfect for this—if you know how to look.

Light first: Golden hour and blue hour transform any scene. Overcast days offer soft, even light. Rain adds reflections. The light dictates the mood before you ever press the shutter.

Anticipation: Watch for patterns—a person entering a frame, a gesture about to happen. Pre-focus, wait, shoot. The best street photos feel spontaneous but often come from patient observation.

Respect: Photograph people, not prey. A smile, a nod, or simply not hiding the camera builds trust. When in doubt, ask. The photo you get with permission can be stronger than the one you steal.""",
        },
    },
    {
        "username": "climate_dr_ira",
        "email": "ira@example.com",
        "first_name": "Ira",
        "last_name": "Johnson",
        "password": "dummy123",
        "bio": "Climate scientist. Communicating science to the public.",
        "post": {
            "title": "Climate Tipping Points: What We Know and What We Fear",
            "excerpt": "Understanding the thresholds that could trigger irreversible change.",
            "content": """Climate tipping points are thresholds beyond which changes become self-reinforcing and largely irreversible. Think of a ball rolling downhill—past a certain point, it won't roll back up on its own.

We've identified several: ice sheet collapse, permafrost melt, Amazon dieback, ocean current shifts. The exact thresholds are uncertain, but we're approaching them. Some may already be in motion.

This isn't doom-mongering—it's physics. The good news: every fraction of a degree we avoid matters. Tipping points aren't binary switches; they're gradual escalations. Our actions now shape which ones we cross. The science is clear. The choice is ours.""",
        },
    },
    {
        "username": "music_lucas",
        "email": "lucas@example.com",
        "first_name": "Lucas",
        "last_name": "Okonkwo",
        "password": "dummy123",
        "bio": "Music producer. Genre-fluid. Exploring African and electronic fusions.",
        "post": {
            "title": "How Streaming Changed Music—And What Comes Next",
            "excerpt": "From albums to playlists to AI: the evolution of how we consume music.",
            "content": """Streaming didn't just change how we listen—it changed what music is. The album, once a coherent artistic statement, has been dethroned by the playlist. Songs compete for 30-second hooks. Virality matters more than cohesion.

For artists, the math is brutal: millions of streams can still mean poverty. For listeners, we have access to everything and connection to nothing. The paradox of abundance.

What's next? Spatial audio, AI-generated music, and new ownership models (NFTs, blockchain) are being tested. None have cracked the fundamental problem: how do artists get paid fairly while music stays accessible? The next decade will define the answer. Or we'll keep searching.""",
        },
    },
]


class Command(BaseCommand):
    help = "Create 10 dummy creators with 10 posts on different topics"

    def add_arguments(self, parser):
        parser.add_argument(
            "--clear",
            action="store_true",
            help="Delete existing dummy creators before creating new ones",
        )

    def handle(self, *args, **options):
        usernames = [c["username"] for c in DUMMY_CREATORS]

        if options["clear"]:
            deleted = User.objects.filter(username__in=usernames).delete()
            self.stdout.write(
                self.style.WARNING(f"Cleared {deleted[0]} existing dummy user(s)")
            )

        created = 0
        for creator in DUMMY_CREATORS:
            user, user_created = User.objects.get_or_create(
                username=creator["username"],
                defaults={
                    "email": creator["email"],
                    "first_name": creator["first_name"],
                    "last_name": creator["last_name"],
                },
            )
            if user_created:
                user.set_password(creator["password"])
                user.save()
                created += 1

            profile, _ = UserProfile.objects.get_or_create(
                user=user,
                defaults={"bio": creator["bio"]},
            )
            if not profile.bio:
                profile.bio = creator["bio"]
                profile.save()

            post_data = creator["post"]
            post, post_created = Post.objects.get_or_create(
                author=user,
                title=post_data["title"],
                defaults={
                    "content": post_data["content"],
                    "excerpt": post_data.get("excerpt", ""),
                    "published": True,
                },
            )
            if post_created:
                self.stdout.write(
                    f"  Created: {creator['username']} -> \"{post_data['title'][:50]}...\""
                )

        self.stdout.write(
            self.style.SUCCESS(f"\nDone. {created} new users created. 10 posts ready.")
        )
