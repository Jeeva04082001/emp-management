from django.db import models


class Role(models.Model):
    name = models.CharField(max_length=100)
    is_active = models.BooleanField(default=True)
    class Meta:
        db_table = "role"


class BloodGroup(models.Model):
    bloodgroup = models.CharField(max_length=100)
    is_active = models.BooleanField(default=True)
    class Meta:
        db_table = "blood_group"

class Department(models.Model):
    name = models.CharField(max_length=100)
    is_active = models.BooleanField(default=True)
    class Meta:
        db_table = "department"

class Designation(models.Model):
    name = models.CharField(max_length=100)
    is_active = models.BooleanField(default=True)
    class Meta:
        db_table = "designation"

 

class Employee(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField(unique=True)
    dob = models.DateField(blank=True, null=True)  # ✅ correct
    age = models.PositiveIntegerField(blank=True, null=True)  # ✅ number
    
    bloodgroup = models.ForeignKey(BloodGroup, on_delete=models.PROTECT,related_name="employees",blank=True, null=True)
    # ===== PROFESSIONAL INFO =====
    department = models.ForeignKey(Department,on_delete=models.PROTECT,related_name="employees")
    designation = models.ForeignKey(Designation,on_delete=models.PROTECT,related_name="employees",blank=True, null=True)
    experience = models.PositiveIntegerField(blank=True, null=True)
    salary = models.DecimalField(max_digits=10, decimal_places=2,blank=True, null=True)
    
    # ===== CONTACT =====
    phone = models.CharField(max_length=15, blank=True, null=True)
    address = models.TextField(blank=True, null=True)
    
    # Documents (LOCAL STORAGE)
    photo = models.ImageField(upload_to="employees/photos/",blank=True,null=True)
    resume = models.FileField(upload_to="employees/resumes/",blank=True,null=True)
    id_proof = models.FileField(upload_to="employees/id_proofs/",blank=True,null=True)

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = "employee"



