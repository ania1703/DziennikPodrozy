using System.ComponentModel.DataAnnotations;

namespace DziennikPodrozy.Api.DTOs;

public class ReorderStopsDto
{
    public DateOnly Date { get; set; }

    [Required]
    public List<int> StopIds { get; set; } = new();
}