import './App.css';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useState } from 'react';

function App() {
  const schema = yup
    .object({
      nome: yup
        .string()
        .required('O nome e obrigatorio')
        .min(3, 'minimo de 3 caracteres'),
      email: yup
        .string()
        .required('O e-mail e obrigatorio')
        .email('E-mail invalido'),
      senha: yup
        .string()
        .required('A senha e obrigatoria')
        .min(6, 'minimo de seis(6) digitos'),
    })
    .required();

  type FormData = yup.InferType<typeof schema>;

  const [cadastros, setCadastros] = useState<FormData[]>([]);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      nome: '',
      email: '',
      senha: '',
    },
  });

  function onSubmit(data: FormData) {
    setCadastros((prevCadastros) => [...prevCadastros, data]);
    reset();
  }

  return (
    <div className="container">
      <form onSubmit={handleSubmit(onSubmit)}>
        <h1>Cadastro</h1>

        <div className="campo-form">
          <label htmlFor="nome">Nome</label>
          <input
            placeholder="digite seu nome"
            {...register('nome')}
            className={errors?.nome && 'input-error'}
          />
          {errors?.nome && <p>{errors?.nome?.message}</p>}
        </div>
        <div className="campo-form">
          <label htmlFor="nome">E-mail</label>
          <input
            placeholder="digite seu email"
            {...register('email')}
            className={errors?.email && 'input-error'}
          />
          {errors?.email && <p>{errors?.email?.message}</p>}
        </div>
        <div className="campo-form">
          <label htmlFor="nome">Senha</label>
          <input
            type="password"
            placeholder="digite sua senha"
            {...register('senha')}
            className={errors?.senha && 'input-error'}
          />
          {errors?.senha && <p>{errors?.senha?.message}</p>}
        </div>
        <button>cadastrar</button>
      </form>

      <div className="cadastros">
        {cadastros.map((cadastro, key) => (
          <span key={key} className='cadastro'>
            <p>Nome: {cadastro.nome}</p>
            <p>E-mail: {cadastro.email}</p>
          </span>
        ))}
      </div>
    </div>
  );
}

export default App;
