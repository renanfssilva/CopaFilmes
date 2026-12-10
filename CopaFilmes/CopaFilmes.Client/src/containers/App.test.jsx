import React from 'react';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { legacy_createStore as createStore, applyMiddleware } from 'redux';
import { thunk } from 'redux-thunk';
import { vi } from 'vitest';
import repositoryReducer from '../store/reducers/repositoryReducer';
import App from './App';

vi.mock('../axios/axios', () => ({
  default: {
    get: vi.fn(() => Promise.resolve({ data: [{ id: 'tt1', titulo: 'Filme de Teste', ano: 2018, nota: 8.5 }] })),
  },
}));

test('renders the selection page with the movies from the API', async () => {
  const store = createStore(repositoryReducer, applyMiddleware(thunk));
  render(<Provider store={store}><App /></Provider>);

  expect(screen.getByText(/Fase de Seleção/i)).toBeInTheDocument();
  expect(await screen.findByLabelText('Filme de Teste')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /GERAR MEU CAMPEONATO/i })).toHaveAttribute('aria-disabled', 'true');
});
