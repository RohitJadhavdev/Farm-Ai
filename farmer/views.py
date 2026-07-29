from django.shortcuts import render

# Create your views here.
def home2(request):
    return render(request,"home2.html")
def about(request):
    return render(request, "about.html")
def chat(request):
    return render(request, "ai-chat.html")
def dashboard(request):
    return render(request,"dashb.html")
def login(request):
    return render(request,"login.html")
def register(request):
    return render(request,"register.html")
def profile(request):
    return render(request,"profile.html")
def services(request):
    return render(request,"services.html")
def weather(request):
    return render(request,"weather.html")
