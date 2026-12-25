using System;
using System.Collections.Generic;

namespace ThreeDPrint.Domain.Entities;

public partial class MaterialType
{
    public int MtypeId { get; set; }

    public string MtypeName { get; set; } = null!;

    public string? MtypeBrand { get; set; }

    public virtual ICollection<Material> Materials { get; set; } = new List<Material>();
}
