from rest_framework import serializers
from .models import *

class AlimentoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Alimento
        fields = '__all__'
        
class IndustrialSerializer(serializers.ModelSerializer):
    class Meta:
        model = Industrial
        fields = '__all__'

class PinturaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Pintura
        fields = '__all__'

class CalderasSerializer(serializers.ModelSerializer):
    class Meta:
        model = Calderas
        fields = '__all__'
        
class AguaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Agua
        fields = '__all__'