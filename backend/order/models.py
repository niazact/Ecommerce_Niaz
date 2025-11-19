from django.db import models
from accounts.models import CustomUser as User
from django.core.validators import MinValueValidator, MaxValueValidator
from decimal import Decimal

class Customer(models.Model):
    code = models.CharField(max_length=20, unique=True)
    name = models.CharField(max_length=100)
    address = models.TextField()
    phone = models.CharField(max_length=20)
    email = models.EmailField()
    created_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return f"{self.code} - {self.name}"

class Salesman(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    employee_id = models.CharField(max_length=20, unique=True)
    phone = models.CharField(max_length=20)
    commission_rate = models.DecimalField(max_digits=5, decimal_places=2, default=0.0)
    
    def __str__(self):
        return f"{self.employee_id} - {self.user.get_full_name()}"

class Product(models.Model):
    code = models.CharField(max_length=50, unique=True)
    name = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    unit_price = models.DecimalField(max_digits=12, decimal_places=2)
    current_stock = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        indexes = [
            models.Index(fields=['code']),
            models.Index(fields=['name']),
            models.Index(fields=['is_active']),
        ]
    
    def __str__(self):
        return f"{self.code} - {self.name}"

class SalesOrder(models.Model):
    ORDER_STATUS = [
        ('draft', 'Draft'),
        ('confirmed', 'Confirmed'),
        ('cancelled', 'Cancelled'),
    ]
    
    order_number = models.CharField(max_length=20, unique=True)
    customer = models.ForeignKey(Customer, on_delete=models.PROTECT)
    salesman = models.ForeignKey(Salesman, on_delete=models.PROTECT)
    order_date = models.DateField()
    status = models.CharField(max_length=20, choices=ORDER_STATUS, default='draft')
    total_amount = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    def calculate_total(self):
        return sum([item.subtotal for item in self.order_items.all()])
    
    def save(self, *args, **kwargs):
        if not self.order_number:
            # Fixed the typo and made it more robust
            last_order = SalesOrder.objects.order_by('-id').first()
            last_id = last_order.id if last_order else 0
            self.order_number = f"SO{last_id + 1:06d}"
        super().save(*args, **kwargs)
    
    def __str__(self):
        return self.order_number

class SalesOrderItem(models.Model):
    order = models.ForeignKey(SalesOrder, on_delete=models.CASCADE, related_name='order_items')
    product = models.ForeignKey(Product, on_delete=models.PROTECT)
    quantity = models.DecimalField(max_digits=10, decimal_places=2, validators=[MinValueValidator(0.01)])
    unit_price = models.DecimalField(max_digits=10, decimal_places=2, validators=[MinValueValidator(0)])
    discount_percent = models.DecimalField(
        max_digits=5, 
        decimal_places=2, 
        default=0,
        validators=[MinValueValidator(0), MaxValueValidator(100)]
    )
    tax_percent = models.DecimalField(
        max_digits=5, 
        decimal_places=2, 
        default=0,
        validators=[MinValueValidator(0), MaxValueValidator(100)]
    )
    
    @property
    def discount_amount(self):
        return (self.unit_price * self.quantity * self.discount_percent) / 100
    
    @property
    def taxable_amount(self):
        return (self.unit_price * self.quantity) - self.discount_amount
    
    @property
    def tax_amount(self):
        return (self.taxable_amount * self.tax_percent) / 100
    
    @property
    def subtotal(self):
        return self.taxable_amount + self.tax_amount
    
    def save(self, *args, **kwargs):
        super().save(*args, **kwargs)
        # Update parent order total
        self.order.total_amount = self.order.calculate_total()
        self.order.save()
    
    def __str__(self):
        return f"{self.order.order_number} - {self.product.code}"