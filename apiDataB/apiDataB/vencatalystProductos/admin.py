from django.contrib import admin

from .models import Alimento, Industrial, Pintura, Calderas, Agua

# Register your models here.
admin.site.register(Alimento)
admin.site.register(Industrial)
admin.site.register(Pintura)
admin.site.register(Calderas)
admin.site.register(Agua)