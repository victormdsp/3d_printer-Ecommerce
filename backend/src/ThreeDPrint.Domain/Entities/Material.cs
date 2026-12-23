using System;
using System.Collections.Generic;

namespace ThreeDPrint.Domain.Entities;

public partial class Material
{
    public int MaterialId { get; set; }

    public string MaterialName { get; set; } = null!;

    public int MaterialAmount { get; set; }

    public string MaterialColor { get; set; } = null!;

    public int MtypeId { get; set; }

    public virtual Materialtype Mtype { get; set; } = null!;

    public virtual ICollection<Productmaterial> Productmaterials { get; set; } = new List<Productmaterial>();
}
