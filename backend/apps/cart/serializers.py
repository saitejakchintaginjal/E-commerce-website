from rest_framework import serializers
from .models import Cart, CartItem
from apps.products.models import ProductVariant


class CartItemSerializer(serializers.ModelSerializer):
    variant_id = serializers.PrimaryKeyRelatedField(
        queryset=ProductVariant.objects.all(), source="variant"
    )

    class Meta:
        model = CartItem
        fields = ("id", "variant_id", "quantity")


class CartSerializer(serializers.ModelSerializer):
    items = CartItemSerializer(many=True, read_only=True)

    class Meta:
        model = Cart
        fields = ("id", "items")
