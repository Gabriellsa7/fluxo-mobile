import { Text } from 'react-native';
import { renderRouter, screen } from 'expo-router/testing-library';

import Index from '@/app/index';

describe('<Index />', () => {
  it('redirects to the login screen', async () => {
    await renderRouter(
      {
        index: Index,
        login: () => <Text>Login screen</Text>,
      },
      { initialUrl: '/' },
    );

    expect(screen).toHavePathname('/login');
    expect(screen.getByText('Login screen')).toBeTruthy();
  });
});
