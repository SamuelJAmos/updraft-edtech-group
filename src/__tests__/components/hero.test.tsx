import { render, screen } from '@testing-library/react';
import Hero from "@/components/hero";

describe('Hero', () => {
  test('renders without crashing', () => {
    render(<Hero />);

    expect(screen.getByRole('heading', { name: /About Updraft Education Group/i })).toBeInTheDocument();
    expect(screen.getByText(/The Updraft Edtech Group was formed with the mission of providing financial and intellectual capital to promising companies in the education and EdTech communities./i)).toBeInTheDocument();
  });
});