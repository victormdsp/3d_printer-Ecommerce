using System;
using System.Collections.Generic;

namespace ThreeDPrint.Domain.Entities;

public partial class Order
{
    public int OrderId { get; set; }

    public decimal OrderTotalPrice { get; set; }

    public DateTime OrderDatestamp { get; set; }

    public int UserId { get; set; }

    public virtual ICollection<Orderproduct> Orderproducts { get; set; } = new List<Orderproduct>();

    public virtual User User { get; set; } = null!;
}
