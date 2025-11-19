from rest_framework import serializers
from .models import Customer, Salesman, Product, SalesOrder, SalesOrderItem

class CustomerSerializer(serializers.ModelSerializer):
    class Meta:
        model = Customer
        fields = '__all__'

class SalesmanSerializer(serializers.ModelSerializer):
    full_name = serializers.CharField(source='user.get_full_name', read_only=True)
    
    class Meta:
        model = Salesman
        fields = '__all__'

class ProductSerializer(serializers.ModelSerializer):
    class Meta:
        model = Product
        fields = '__all__'


class SalesOrderItemSerializer(serializers.ModelSerializer):
    product_code = serializers.CharField(source='product.code', read_only=True)
    product_name = serializers.CharField(source='product.name', read_only=True)
    subtotal = serializers.DecimalField(max_digits=12, decimal_places=2, read_only=True)
    
    class Meta:
        model = SalesOrderItem
        fields = '__all__'
        extra_kwargs = {
            'order': {'required': False}  # This is the key fix
        }



class SalesOrderSerializer(serializers.ModelSerializer):
    order_items = SalesOrderItemSerializer(many=True, read_only=True)
    customer_name = serializers.CharField(source='customer.name', read_only=True)
    salesman_name = serializers.CharField(source='salesman.user.get_full_name', read_only=True)
    
    class Meta:
        model = SalesOrder
        fields = '__all__'

class SalesOrderCreateSerializer(serializers.ModelSerializer):
    order_items = SalesOrderItemSerializer(many=True)
    
    class Meta:
        model = SalesOrder
        fields = '__all__'
        extra_kwargs = {
            'order_number': {'required': False}  # This is the key fix
        }
    
    def create(self, validated_data):
        order_items_data = validated_data.pop('order_items')
        order = SalesOrder.objects.create(**validated_data)
        
        for item_data in order_items_data:
            SalesOrderItem.objects.create(order=order, **item_data)
        
        order.total_amount = order.calculate_total()
        order.save()
        return order
    
    def update(self, instance, validated_data):
        order_items_data = validated_data.pop('order_items', None)
        
        # Update main order fields
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()
        
        # Update order items if provided
        if order_items_data is not None:
            # Delete existing items
            instance.order_items.all().delete()
            # Create new items
            for item_data in order_items_data:
                SalesOrderItem.objects.create(order=instance, **item_data)
            
            instance.total_amount = instance.calculate_total()
            instance.save()
        
        return instance