using System.ComponentModel.DataAnnotations;

public class Task
{
    public int Id { get; set; }

    [Required(ErrorMessage = "O título é obrigatório")]
    [StringLength(100, ErrorMessage = "O título deve ter no máximo 100 caracteres")]
    public string Title { get; set; } = string.Empty;

    [StringLength(500, ErrorMessage = "A descrição deve ter no máximo 500 caracteres")]
    public string Description { get; set; } = string.Empty;

    [Required(ErrorMessage = "O status é obrigatório")]
    [RegularExpression("^(Pendente|Concluída)$", ErrorMessage = "Status deve ser 'Pendente' ou 'Concluída'")]
    public string Status { get; set; } = "Pendente";

    public DateTime CreationDate { get; set; } = DateTime.Now;

    public DateTime? CompletedAt { get; set; }

    [StringLength(100, ErrorMessage = "O nome de quem completou deve ter no máximo 100 caracteres")]
    public string? CompletedBy { get; set; }
}