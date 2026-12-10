using Mapster;
using Entities.DTOs;
using Entities.Models;

namespace CopaFilmes.WebAPI
{
    public class MappingProfile : IRegister
    {
        public void Register(TypeAdapterConfig config)
        {
            config.NewConfig<Filme, FilmeDto>();
        }
    }
}
