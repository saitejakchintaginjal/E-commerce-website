from django.contrib.auth.models import AbstractUser
from django.db import models


# Create your models here.
class User(AbstractUser):
    ROLE_CHOICES = (
        ("ADMIN", "Admin"),
        ("CUSTOMER", "Customer"),
        ("SELLER", "Seller"),
    )

    role = models.CharField(max_length=10, choices=ROLE_CHOICES, default="CUSTOMER")

    def __str__(self):
        return self.username
