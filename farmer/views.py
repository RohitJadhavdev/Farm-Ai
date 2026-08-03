from django.shortcuts import render, redirect
from .models import userRegistration
from django.contrib import messages

# Create your views here.
def home(request):
    return render(request, "home.html")


# def home2(request):
#     return render(request, "home2.html")


def about(request):
    return render(request, "about.html")


def chat(request):
    return render(request, "ai-chat.html")


def dashboard(request):
    return render(request, "dashb.html")



def login(request):
    if request.method == "POST":
        userName = request.POST.get("userName")
        password = request.POST.get("password")

        user = userRegistration.objects.filter(userName=userName, password=password).first()

        if user:
            messages.success(request, "Login successful")
            return redirect("dashboard")
        else:
            messages.error(request, "Invalid username or password")
            return redirect("login")

    return render(request, "login.html")


def register(request):
    if request.method == "POST":
        fullName = request.POST.get("fullName")
        userName = request.POST.get("userName")
        password = request.POST.get("password")
        email = request.POST.get("email")
        phone = request.POST.get("phone")
        userRegistration.objects.create(
            fullName=fullName,
            userName=userName,
            password=password,
            Email=email,
            phone=phone,
        )
        messages.success(request, "Registration successfully")
        return redirect("login")
    return render(request, "register.html")


def profile(request):
    return render(request, "profile.html")


def services(request):
    return render(request, "services.html")


def weather(request):

    return render(request,"weather.html")

def contact(request):
    return render (request,"contact.html")



def features(request):
    return render(request, "features.html")