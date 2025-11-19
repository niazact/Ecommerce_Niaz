from django_filters import rest_framework as filters
from .models import Product

class ProductFilter(filters.FilterSet):
    min_Price = filters.NumberFilter(field_name="price", lookup_expr='gte')
    max_Price = filters.NumberFilter(field_name="price", lookup_expr='lte')
    category = filters.CharFilter(field_name="category", lookup_expr='icontains')
    name = filters.CharFilter(field_name="name", lookup_expr='icontains')
    inStock = filters.BooleanFilter(method='filter_in_stock')
    
    
    
    class Meta:
        model = Product
        fields = ['category', 'name']


    def filter_in_stock(self, queryset, name, value):
        """
        Custom method to filter products based on stock availability
        Returns products where count_in_stock > 0 if value is True
        Returns products where count_in_stock = 0 if value is False
        """
        if value is True:
            return queryset.filter(countInStock__gt=0)
        elif value is False:
            return queryset.filter(countInStock__lt=0)
        return queryset