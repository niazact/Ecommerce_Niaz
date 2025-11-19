from rest_framework import serializers
from accounts.models import CustomUser 
from rest_framework_simplejwt.tokens import RefreshToken
from .models import Product, Order, OrderItem, ShippingAddress, Review
from accounts.serializers import UserSerializer
from django.conf import settings

class ReviewSerializer(serializers.ModelSerializer):
    class Meta:
        model = Review
        fields = '__all__'

'''
    def validate(self, data):
        product = data['product']
        quantity = data['quantity']
        if product.stock < quantity:
            raise serializers.ValidationError({
                'quantity': f'Insufficient stock for {product.name}. Available: {product.stock}, requested: {quantity}'
            })
        return data


        def to_representation(self, instance):
        ret = super().to_representation(instance)
        if ret['image'] and not ret['image'].startswith('http'):
            request = self.context.get('request')
            base_url = (
                request.build_absolute_uri('/')[:-1]
                if request
                else f"http://localhost:8000{settings.MEDIA_URL.rstrip('/')}"
            )
            ret['image'] = f"{base_url}{ret['image']}"
        return ret

    def to_representation1(self, instance):
        ret = super().to_representation(instance)
        if ret['image'] and not ret['image'].startswith('http'):
            request = self.context.get('request')
            base_url = request.build_absolute_uri('/')[:-1] if request else settings.MEDIA_URL.rstrip('/')
            ret['image'] = f"{base_url}{ret['image']}"
        return ret
'''

class ProductSerializer(serializers.ModelSerializer):
    reviews = serializers.SerializerMethodField(read_only=True)

    class Meta:
        model = Product
        fields = '__all__'

    def to_representation(self, instance):
        ret = super().to_representation(instance)
        if ret['image'] and not ret['image'].startswith('http'):
            request = self.context.get('request')
            base_url = (
                request.build_absolute_uri('/')[:-1]
                if request
                else f"http://localhost:8000{settings.MEDIA_URL.rstrip('/')}"
            )
            
            original =f"{base_url}{ret['image']}" 
            result = original.replace('/media/media/', '/media/')
            print('url ',result)
            ret['image'] = result 
        return ret

    def validate_image(self, value):
        if value and value.size > 2 * 1024 * 1024:  # 2MB limit
            raise serializers.ValidationError('Image size must be under 2MB.')
        return value
    
    def get_reviews(self, obj):
        reviews = obj.review_set.all()
        serializer = ReviewSerializer(reviews, many=True)
        return serializer.data
    
    
          
        
    
    

class ShippingAddressSerializer(serializers.ModelSerializer):
    class Meta:
        model = ShippingAddress
        fields = '__all__'


class OrderItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = OrderItem
        fields = '__all__'


class OrderSerializer(serializers.ModelSerializer):
    orderItems = serializers.SerializerMethodField(read_only=True)
    shippingAddress = serializers.SerializerMethodField(read_only=True)
    user = serializers.SerializerMethodField(read_only=True)

    class Meta:
        model = Order
        fields = '__all__'

    def get_orderItems(self, obj):
        items = obj.orderitem_set.all()
        serializer = OrderItemSerializer(items, many=True)
        return serializer.data

    def get_shippingAddress(self, obj):
        try:
            address = ShippingAddressSerializer(
                obj.shippingaddress, many=False).data
        except:
            address = False
        return address

    def get_user(self, obj):
        user = obj.user
        serializer = UserSerializer(user, many=False)
        return serializer.data
