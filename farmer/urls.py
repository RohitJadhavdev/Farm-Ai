from django.urls import path
from . import views
urlpatterns = [
path("", views.home2, name="home2"),
path("about/", views.about, name="about"),
path("chat/", views.chat, name="chat"),
path("dashboard/", views.dashboard, name="dashboard"),
path("login/", views.login, name="login"),
path("register/", views.register, name="register"),
path("profile/", views.profile, name="profile"),
path("services/", views.services, name="services"),
path("weather/", views.weather, name="weather"),
]