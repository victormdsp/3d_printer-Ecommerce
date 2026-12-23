using System;
using System.Collections.Generic;

namespace ThreeDPrint.Domain.Entities;

public partial class Productmaterial
{
    public int PmaterialId { get; set; }

    public int ProductId { get; set; }

    public int MaterialId { get; set; }

    public decimal PmaterialQuantity { get; set; }

    public virtual Material Material { get; set; } = null!;

    public virtual Product Product { get; set; } = null!;
}
