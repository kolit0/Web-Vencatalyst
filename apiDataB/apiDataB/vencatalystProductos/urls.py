from django.urls import path, include
from rest_framework import routers
from rest_framework.authtoken.views import obtain_auth_token
from vencatalystProductos import views

router = routers.DefaultRouter()
router.register(r'alimento', views.AlimentoView, 'alimento')
router.register(r'industrial', views.IndustrialView, 'industrial')
router.register(r'pintura', views.PinturaView, 'pintura')
router.register(r'calderas', views.CalderasView, 'calderas')
router.register(r'agua', views.AguaView, 'agua')

urlpatterns = [
    path('apiDB/', include(router.urls)),
    path('apiDB/auth/login/', obtain_auth_token, name='api_token_auth'),
]