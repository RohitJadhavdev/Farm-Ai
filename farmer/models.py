from django.db import models

# Create your models here.

class userRegistration(models.Model):
    fullName=models.CharField(max_length=200)
    userName=models.CharField(max_length=200,unique=True)
    password=models.CharField(max_length=200)
    Email=models.EmailField(max_length=200, unique=True, null=True, blank=True)
    phone=models.IntegerField(unique=True, null=True, blank=True)
    # village=models.CharField(max_length=200)

    def __str__(self):
        return self.fullName 