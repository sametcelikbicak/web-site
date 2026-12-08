import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import SkillsPage from '@/pages/SkillsPage';

describe('SkillsPage', () => {
  it('renders title and subtitle', () => {
    render(<SkillsPage />);
    expect(screen.getByText('Skills')).toBeInTheDocument();
    expect(
      screen.getByText(/My technical skills include mode/)
    ).toBeInTheDocument();
  });

  it('renders 4 skill categories', () => {
    const { container } = render(<SkillsPage />);
    expect(container.querySelectorAll('.skill-category')).toHaveLength(4);
  });

  it('renders the AI Agents category with its agents', () => {
    render(<SkillsPage />);
    expect(screen.getByText('AI Agents & Tools')).toBeInTheDocument();
    expect(screen.getByText('OpenCode')).toBeInTheDocument();
    expect(screen.getByText('Claude')).toBeInTheDocument();
    expect(screen.getByText('Codex')).toBeInTheDocument();
    expect(screen.getAllByText('omp(oh-my-pi)')).toHaveLength(1);
    expect(screen.getByText('OmniRoute')).toBeInTheDocument();
    expect(screen.getByText('Freebuff')).toBeInTheDocument();
    expect(screen.getByText('Antigravity')).toBeInTheDocument();
    expect(screen.getByText('Devin')).toBeInTheDocument();
  });

  it('renders skill cards with icon wrappers', () => {
    const { container } = render(<SkillsPage />);
    expect(container.querySelectorAll('.skill-card').length).toBeGreaterThan(0);
    expect(
      container.querySelectorAll('.skill-icon-wrapper').length
    ).toBeGreaterThan(0);
  });

  it('renders skill names', () => {
    render(<SkillsPage />);
    expect(screen.getByText('Angular')).toBeInTheDocument();
    expect(screen.getByText('TypeScript')).toBeInTheDocument();
    expect(screen.getByText('React')).toBeInTheDocument();
  });
});
