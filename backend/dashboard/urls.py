from django.urls import path

from .views import *

urlpatterns = [

    path(
        'admin-dashboard/',
        AdminDashboard.as_view()
    ),

    path(
        'manager-dashboard/',
        ManagerDashboard.as_view()
    ),

    path(
        'employee-dashboard/',
        EmployeeDashboard.as_view()
    ),
]