import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the biographical profile before the header', () => {
  const { container } = render(<App />);
  const profileHeadings = [
    screen.getByRole('heading', { name: /personal information/i }),
    screen.getByRole('heading', { name: /education/i }),
    screen.getByRole('heading', { name: /hobbies/i }),
  ];
  const app = container.querySelector('.app');
  const header = app.querySelector('header');
  const profileSections = Array.from(app.children).slice(0, 3);

  profileHeadings.forEach((heading, index) => {
    expect(profileSections[index]).toContainElement(heading);
  });
  expect(Array.from(app.children).indexOf(header)).toBe(3);
});
