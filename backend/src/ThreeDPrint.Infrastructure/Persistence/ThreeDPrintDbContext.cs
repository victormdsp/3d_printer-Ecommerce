using System;
using System.Collections.Generic;
using Microsoft.EntityFrameworkCore;
using ThreeDPrint.Domain.Entities;

namespace ThreeDPrint.Infrastructure.Persistence;

public partial class ThreeDPrintDbContext : DbContext
{
    public ThreeDPrintDbContext(DbContextOptions<ThreeDPrintDbContext> options)
        : base(options)
    {
    }

    public virtual DbSet<Material> Materials { get; set; }

    public virtual DbSet<Materialtype> Materialtypes { get; set; }

    public virtual DbSet<Order> Orders { get; set; }

    public virtual DbSet<Orderproduct> Orderproducts { get; set; }

    public virtual DbSet<Printer> Printers { get; set; }

    public virtual DbSet<Printertype> Printertypes { get; set; }

    public virtual DbSet<Product> Products { get; set; }

    public virtual DbSet<Productmaterial> Productmaterials { get; set; }

    public virtual DbSet<User> Users { get; set; }

    public virtual DbSet<Usertype> Usertypes { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Material>(entity =>
        {
            entity.HasKey(e => e.MaterialId).HasName("materials_pkey");

            entity.ToTable("materials");

            entity.Property(e => e.MaterialId)
                .UseIdentityAlwaysColumn()
                .HasColumnName("material_id");
            entity.Property(e => e.MaterialAmount).HasColumnName("material_amount");
            entity.Property(e => e.MaterialColor)
                .HasColumnType("character varying")
                .HasColumnName("material_color");
            entity.Property(e => e.MaterialName)
                .HasColumnType("character varying")
                .HasColumnName("material_name");
            entity.Property(e => e.MtypeId).HasColumnName("mtype_id");

            entity.HasOne(d => d.Mtype).WithMany(p => p.Materials)
                .HasForeignKey(d => d.MtypeId)
                .OnDelete(DeleteBehavior.Restrict)
                .HasConstraintName("materials_mtype_id_fkey");
        });

        modelBuilder.Entity<Materialtype>(entity =>
        {
            entity.HasKey(e => e.MtypeId).HasName("materialtype_pkey");

            entity.ToTable("materialtype");

            entity.Property(e => e.MtypeId)
                .UseIdentityAlwaysColumn()
                .HasColumnName("mtype_id");
            entity.Property(e => e.MtypeBrand)
                .HasColumnType("character varying")
                .HasColumnName("mtype_brand");
            entity.Property(e => e.MtypeName)
                .HasColumnType("character varying")
                .HasColumnName("mtype_name");
        });

        modelBuilder.Entity<Order>(entity =>
        {
            entity.HasKey(e => e.OrderId).HasName("orders_pkey");

            entity.ToTable("orders");

            entity.Property(e => e.OrderId)
                .UseIdentityAlwaysColumn()
                .HasColumnName("order_id");
            entity.Property(e => e.OrderDatestamp)
                .HasDefaultValueSql("CURRENT_DATE")
                .HasColumnType("timestamp without time zone")
                .HasColumnName("order_datestamp");
            entity.Property(e => e.OrderTotalPrice)
                .HasPrecision(10, 2)
                .HasColumnName("order_total_price");
            entity.Property(e => e.UserId).HasColumnName("user_id");

            entity.HasOne(d => d.User).WithMany(p => p.Orders)
                .HasForeignKey(d => d.UserId)
                .OnDelete(DeleteBehavior.Restrict)
                .HasConstraintName("orders_user_id_fkey");
        });

        modelBuilder.Entity<Orderproduct>(entity =>
        {
            entity.HasKey(e => e.OproductId).HasName("orderproducts_pkey");

            entity.ToTable("orderproducts");

            entity.Property(e => e.OproductId)
                .UseIdentityAlwaysColumn()
                .HasColumnName("oproduct_id");
            entity.Property(e => e.OproductQuantity).HasColumnName("oproduct_quantity");
            entity.Property(e => e.OproductUnitPrice)
                .HasPrecision(10, 2)
                .HasColumnName("oproduct_unit_price");
            entity.Property(e => e.OrderId).HasColumnName("order_id");
            entity.Property(e => e.ProductId).HasColumnName("product_id");

            entity.HasOne(d => d.Order).WithMany(p => p.Orderproducts)
                .HasForeignKey(d => d.OrderId)
                .OnDelete(DeleteBehavior.Restrict)
                .HasConstraintName("orderproducts_order_id_fkey");

            entity.HasOne(d => d.Product).WithMany(p => p.Orderproducts)
                .HasForeignKey(d => d.ProductId)
                .OnDelete(DeleteBehavior.Restrict)
                .HasConstraintName("orderproducts_product_id_fkey");
        });

        modelBuilder.Entity<Printer>(entity =>
        {
            entity.HasKey(e => e.PrinterId).HasName("printers_pkey");

            entity.ToTable("printers");

            entity.Property(e => e.PrinterId)
                .UseIdentityAlwaysColumn()
                .HasColumnName("printer_id");
            entity.Property(e => e.PrinterName)
                .HasColumnType("character varying")
                .HasColumnName("printer_name");
            entity.Property(e => e.PrinterRegisteredDatestamp)
                .HasDefaultValueSql("CURRENT_DATE")
                .HasColumnType("timestamp without time zone")
                .HasColumnName("printer_registered_datestamp");
            entity.Property(e => e.PtypeId).HasColumnName("ptype_id");

            entity.HasOne(d => d.Ptype).WithMany(p => p.Printers)
                .HasForeignKey(d => d.PtypeId)
                .OnDelete(DeleteBehavior.Restrict)
                .HasConstraintName("printers_ptype_id_fkey");
        });

        modelBuilder.Entity<Printertype>(entity =>
        {
            entity.HasKey(e => e.PtypeId).HasName("printertype_pkey");

            entity.ToTable("printertype");

            entity.Property(e => e.PtypeId)
                .UseIdentityAlwaysColumn()
                .HasColumnName("ptype_id");
            entity.Property(e => e.PtypeDescription)
                .HasColumnType("character varying")
                .HasColumnName("ptype_description");
            entity.Property(e => e.PtypeName)
                .HasColumnType("character varying")
                .HasColumnName("ptype_name");
        });

        modelBuilder.Entity<Product>(entity =>
        {
            entity.HasKey(e => e.ProductId).HasName("products_pkey");

            entity.ToTable("products");

            entity.Property(e => e.ProductId)
                .UseIdentityAlwaysColumn()
                .HasColumnName("product_id");
            entity.Property(e => e.ProductDescription)
                .HasColumnType("character varying")
                .HasColumnName("product_description");
            entity.Property(e => e.ProductName)
                .HasColumnType("character varying")
                .HasColumnName("product_name");
            entity.Property(e => e.ProductPrice)
                .HasPrecision(10, 2)
                .HasColumnName("product_price");
            entity.Property(e => e.ProductTotalInStock).HasColumnName("product_total_in_stock");
        });

        modelBuilder.Entity<Productmaterial>(entity =>
        {
            entity.HasKey(e => e.PmaterialId).HasName("productmaterials_pkey");

            entity.ToTable("productmaterials");

            entity.Property(e => e.PmaterialId)
                .UseIdentityAlwaysColumn()
                .HasColumnName("pmaterial_id");
            entity.Property(e => e.MaterialId).HasColumnName("material_id");
            entity.Property(e => e.PmaterialQuantity)
                .HasPrecision(10, 2)
                .HasColumnName("pmaterial_quantity");
            entity.Property(e => e.ProductId).HasColumnName("product_id");

            entity.HasOne(d => d.Material).WithMany(p => p.Productmaterials)
                .HasForeignKey(d => d.MaterialId)
                .OnDelete(DeleteBehavior.Restrict)
                .HasConstraintName("productmaterials_material_id_fkey");

            entity.HasOne(d => d.Product).WithMany(p => p.Productmaterials)
                .HasForeignKey(d => d.ProductId)
                .OnDelete(DeleteBehavior.Restrict)
                .HasConstraintName("productmaterials_product_id_fkey");
        });

        modelBuilder.Entity<User>(entity =>
        {
            entity.HasKey(e => e.UserId).HasName("users_pkey");

            entity.ToTable("users");

            entity.HasIndex(e => e.UserEmail, "users_user_email_key").IsUnique();

            entity.Property(e => e.UserId)
                .UseIdentityAlwaysColumn()
                .HasColumnName("user_id");
            entity.Property(e => e.UserEmail)
                .HasColumnType("character varying")
                .HasColumnName("user_email");
            entity.Property(e => e.UserName)
                .HasColumnType("character varying")
                .HasColumnName("user_name");
            entity.Property(e => e.UserPassword)
                .HasColumnType("character varying")
                .HasColumnName("user_password");
            entity.Property(e => e.UtypeId).HasColumnName("utype_id");

            entity.HasOne(d => d.Utype).WithMany(p => p.Users)
                .HasForeignKey(d => d.UtypeId)
                .OnDelete(DeleteBehavior.Restrict)
                .HasConstraintName("users_utype_id_fkey");
        });

        modelBuilder.Entity<Usertype>(entity =>
        {
            entity.HasKey(e => e.UtypeId).HasName("usertypes_pkey");

            entity.ToTable("usertypes");

            entity.HasIndex(e => e.UtypeAccessLevel, "usertypes_utype_access_level_key").IsUnique();

            entity.HasIndex(e => e.UtypeName, "usertypes_utype_name_key").IsUnique();

            entity.Property(e => e.UtypeId)
                .UseIdentityAlwaysColumn()
                .HasColumnName("utype_id");
            entity.Property(e => e.UtypeAccessLevel).HasColumnName("utype_access_level");
            entity.Property(e => e.UtypeName)
                .HasColumnType("character varying")
                .HasColumnName("utype_name");
        });

        OnModelCreatingPartial(modelBuilder);
    }

    partial void OnModelCreatingPartial(ModelBuilder modelBuilder);
}
