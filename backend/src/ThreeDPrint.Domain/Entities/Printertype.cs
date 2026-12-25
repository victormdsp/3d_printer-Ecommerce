using System;
using System.Collections.Generic;

namespace ThreeDPrint.Domain.Entities;

public partial class PrinterType
{
    public int PtypeId { get; set; }

    public string? PtypeDescription { get; set; }

    public string PtypeName { get; set; } = null!;

    public virtual ICollection<Printer> Printers { get; set; } = new List<Printer>();
}
