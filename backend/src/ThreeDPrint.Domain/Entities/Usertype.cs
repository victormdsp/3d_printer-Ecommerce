using System;
using System.Collections.Generic;

namespace ThreeDPrint.Domain.Entities;

public partial class UserType
{
    public int UtypeId { get; set; }

    public string UtypeName { get; set; } = null!;

    public int UtypeAccessLevel { get; set; }

    public virtual ICollection<User> Users { get; set; } = new List<User>();
}
