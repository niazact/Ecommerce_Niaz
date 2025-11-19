from django.contrib import admin

from .models import Customer, Salesman, Product, SalesOrder, SalesOrderItem

# Register your models here.


admin.site.register(Product)
admin.site.register(Customer)
admin.site.register(SalesOrder)
admin.site.register(SalesOrderItem)
admin.site.register(Salesman)

