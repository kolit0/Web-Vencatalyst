from rest_framework import status, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response
from .serializer import *
from .models import *


class SafePostCrudMixin:
    @action(detail=True, methods=['post'], url_path='actualizar')
    def actualizar(self, request, pk=None):
        instance = self.get_object()
        serializer = self.get_serializer(instance, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data)

    @action(detail=True, methods=['post'], url_path='eliminar')
    def eliminar(self, request, pk=None):
        instance = self.get_object()
        instance.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


class AlimentoView(SafePostCrudMixin, viewsets.ModelViewSet):
    serializer_class = AlimentoSerializer
    queryset = Alimento.objects.all()


class IndustrialView(SafePostCrudMixin, viewsets.ModelViewSet):
    serializer_class = IndustrialSerializer
    queryset = Industrial.objects.all()


class PinturaView(SafePostCrudMixin, viewsets.ModelViewSet):
    serializer_class = PinturaSerializer
    queryset = Pintura.objects.all()


class CalderasView(SafePostCrudMixin, viewsets.ModelViewSet):
    serializer_class = CalderasSerializer
    queryset = Calderas.objects.all()


class AguaView(SafePostCrudMixin, viewsets.ModelViewSet):
    serializer_class = AguaSerializer
    queryset = Agua.objects.all()
