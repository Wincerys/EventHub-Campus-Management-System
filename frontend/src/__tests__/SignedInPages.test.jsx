import { render, screen, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MemoryRouter } from 'react-router-dom';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import MyRsvpsPage from '../pages/MyRsvpsPage';
import ProfilePage from '../pages/ProfilePage';
import * as api from '../services/api';

vi.mock('../services/api', () => ({
  isAuthed: vi.fn(),
  getEvents: vi.fn(),
  getMyRsvps: vi.fn(),
  getMyProfile: vi.fn(),
  getMyEvents: vi.fn(),
  updateMyProfile: vi.fn(),
  getAllBadges: vi.fn(),
  getMyBadges: vi.fn(),
  getMyBadgeProgress: vi.fn(),
}));

const queryClient = () => new QueryClient({ defaultOptions: { queries: { retry: false } } });
const wrap = (client, Page) => (
  <QueryClientProvider client={client}>
    <MemoryRouter>
      <Page />
    </MemoryRouter>
  </QueryClientProvider>
);

describe.each([
  ['MyRsvpsPage', MyRsvpsPage, /to display your RSVP/],
  ['ProfilePage', ProfilePage, /to view your profile/],
])('%s', (_, Page, loginPrompt) => {
  beforeEach(() => {
    vi.clearAllMocks();
    api.getEvents.mockResolvedValue([]);
    api.getMyRsvps.mockResolvedValue([]);
    api.getMyProfile.mockResolvedValue({ name: 'Olivia', email: 'o@example.com', role: 'STUDENT' });
    api.getAllBadges.mockResolvedValue([]);
    api.getMyBadges.mockResolvedValue([]);
    api.getMyBadgeProgress.mockResolvedValue([]);
  });

  it('asks signed-out users to log in without fetching anything', () => {
    api.isAuthed.mockReturnValue(false);
    render(wrap(queryClient(), Page));

    expect(screen.getByText(loginPrompt)).toBeInTheDocument();
    expect(api.getMyRsvps).not.toHaveBeenCalled();
    expect(api.getMyProfile).not.toHaveBeenCalled();
  });

  it('shows the log-in prompt instead of crashing when the user signs out', async () => {
    api.isAuthed.mockReturnValue(true);
    const client = queryClient();
    const { rerender } = render(wrap(client, Page));
    await waitFor(() => expect(screen.queryByText(/loading/i)).not.toBeInTheDocument());
    expect(screen.queryByText(loginPrompt)).not.toBeInTheDocument();

    api.isAuthed.mockReturnValue(false);
    rerender(wrap(client, Page));

    expect(screen.getByText(loginPrompt)).toBeInTheDocument();
  });

  it('shows the page instead of crashing when the user signs in', async () => {
    api.isAuthed.mockReturnValue(false);
    const client = queryClient();
    const { rerender } = render(wrap(client, Page));
    expect(screen.getByText(loginPrompt)).toBeInTheDocument();

    api.isAuthed.mockReturnValue(true);
    rerender(wrap(client, Page));

    await waitFor(() => expect(screen.queryByText(/loading/i)).not.toBeInTheDocument());
    expect(screen.queryByText(loginPrompt)).not.toBeInTheDocument();
  });
});
