from django.urls import path
from . import views
urlpatterns = [
path("", views.home, name="home"),
path("about/", views.about, name="about"),
path("chat/", views.chat, name="chat"),
path("dashboard/", views.dashboard, name="dashboard"),
path("login/", views.login, name="login"),
path("register/", views.register, name="register"),
path("profile/", views.profile, name="profile"),
path("services/", views.services, name="services"),
path("weather/", views.weather, name="weather"),
<<<<<<< HEAD
path("contact/",views.contact,name="contact"),
]
=======
]
>>>>>>> d1f9023983f917a7d069e1e4f3d78e5044add315
