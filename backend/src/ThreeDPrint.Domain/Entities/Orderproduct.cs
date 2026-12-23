using System;
using System.Collections.Generic;

namespace ThreeDPrint.Domain.Entities;

public partial class Orderproduct
{
    public int OproductId { get; set; }

    public int ProductId { get; set; }

    public int OrderId { get; set; }

    public int OproductQuantity { get; set; }

    public decimal OproductUnitPrice { get; set; }

    public virtual Order Order { get; set; } = null!;

    public virtual Product Product { get; set; } = null!;
}
