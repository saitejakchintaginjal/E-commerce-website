from django.urls import path
from .views import CheckoutView, UserOrderHistoryView

urlpatterns = [
    path("orders/checkout/", CheckoutView.as_view()),
    path("orders/", UserOrderHistoryView.as_view()),
]
