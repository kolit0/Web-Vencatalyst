from django.db import models

# Create your models here.

class Alimento(models.Model):
    title = models.CharField(max_length=255)
    presentation = models.CharField(max_length=255)
    description = models.TextField()
    imageProduct = models.ImageField(upload_to='media/products', null=True, blank=True)
    imageDanger = models.ImageField(upload_to='media/danger', null=True, blank=True)
    fichaPdf = models.FileField(upload_to='pdf/Ficha-Tecnica', null=True, blank=True)
    hojaPdf = models.FileField(upload_to='pdf/Hojas-Seguridad', null=True, blank=True)
    
    class Meta:
        ordering = ('title',)
    
    def __str__(self):
        return self.title

class Industrial(models.Model):
    title = models.CharField(max_length=255)
    presentation = models.CharField(max_length=255)
    description = models.TextField()
    imageProduct = models.ImageField(upload_to='media/products', null=True, blank=True)
    imageDanger = models.ImageField(upload_to='media/danger', null=True, blank=True)
    fichaPdf = models.FileField(upload_to='pdf/Ficha-Tecnica', null=True, blank=True)
    hojaPdf = models.FileField(upload_to='pdf/Hojas-Seguridad', null=True, blank=True)
    
    class Meta:
        ordering = ('title',)
    
    def __str__(self):
        return self.title
    
class Pintura(models.Model):
    title = models.CharField(max_length=255)
    presentation = models.CharField(max_length=255)
    description = models.TextField()
    imageProduct = models.ImageField(upload_to='media/products', null=True, blank=True)
    imageDanger = models.ImageField(upload_to='media/danger', null=True, blank=True)
    fichaPdf = models.FileField(upload_to='pdf/Ficha-Tecnica', null=True, blank=True)
    hojaPdf = models.FileField(upload_to='pdf/Hojas-Seguridad', null=True, blank=True)
    
    class Meta:
        ordering = ('title',)
    
    def __str__(self):
        return self.title
    
class Calderas(models.Model):
    title = models.CharField(max_length=255)
    presentation = models.CharField(max_length=255)
    description = models.TextField()
    imageProduct = models.ImageField(upload_to='media/products', null=True, blank=True)
    imageDanger = models.ImageField(upload_to='media/danger', null=True, blank=True)
    fichaPdf = models.FileField(upload_to='pdf/Ficha-Tecnica', null=True, blank=True)
    hojaPdf = models.FileField(upload_to='pdf/Hojas-Seguridad', null=True, blank=True)
    
    class Meta:
        ordering = ('title',)
    
    def __str__(self):
        return self.title
    
class Agua(models.Model):
    title = models.CharField(max_length=255)
    presentation = models.CharField(max_length=255)
    description = models.TextField()
    imageProduct = models.ImageField(upload_to='media/products', null=True, blank=True)
    imageDanger = models.ImageField(upload_to='media/danger', null=True, blank=True)
    fichaPdf = models.FileField(upload_to='pdf/Ficha-Tecnica', null=True, blank=True)
    hojaPdf = models.FileField(upload_to='pdf/Hojas-Seguridad', null=True, blank=True)
    
    class Meta:
        ordering = ('title',)
    
    def __str__(self):
        return self.title