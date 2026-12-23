using System;
using System.Collections.Generic;

namespace ThreeDPrint.Domain.Entities;

public partial class Printer
{
    public int PrinterId { get; set; }

    public string PrinterName { get; set; } = null!;

    public DateTime PrinterRegisteredDatestamp { get; set; }

    public int PtypeId { get; set; }

    public virtual Printertype Ptype { get; set; } = null!;
}
