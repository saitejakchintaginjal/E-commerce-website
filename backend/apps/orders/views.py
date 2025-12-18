from rest_framework.views import APIView
from rest_framework.generics import ListAPIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.db import transaction
from rest_framework import status

from .models import Order, OrderItem
from .serializers import OrderSerializer
from apps.cart.models import Cart


class CheckoutView(APIView):
    permission_classes = [IsAuthenticated]

    @transaction.atomic
    def post(self, request):
        cart = (
            Cart.objects.select_related("user")
            .prefetch_related("items__variant")
            .get(user=request.user)
        )

        if not cart.items.exists():
            return Response(
                {"detail": "Cart is empty"},
                status=status.HTTP_400_BAD_REQUEST,
            )

        total = 0
        order = Order.objects.create(
            user=request.user,
            total_amount=0,
        )

        for item in cart.items.all():
            variant = item.variant

            if item.quantity > variant.stock:
                return Response(
                    {"detail": "Insufficient stock"},
                    status=status.HTTP_400_BAD_REQUEST,
                )

            variant.stock -= item.quantity
            variant.save()

            OrderItem.objects.create(
                order=order,
                variant=variant,
                price=variant.price,
                quantity=item.quantity,
            )

            total += variant.price * item.quantity

        order.total_amount = total
        order.save()

        cart.items.all().delete()

        serializer = OrderSerializer(order)
        return Response(serializer.data, status=status.HTTP_201_CREATED)


class UserOrderHistoryView(ListAPIView):
    serializer_class = OrderSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return (
            Order.objects.filter(user=self.request.user)
            .prefetch_related("items__variant")
            .order_by("-created_at")
        )
