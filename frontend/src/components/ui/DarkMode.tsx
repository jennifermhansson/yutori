import React, { useContext } from 'react';
import { ActionIcon } from '@mantine/core';
import { Icons } from './iconsLibrary';

import ColorSchemeContext from '../../context/ColorSchemeContext';

function Demo() {
    const { LightMode, DarkMode } = Icons;
  const colorSchemeContext = useContext(ColorSchemeContext);
  const dark = colorSchemeContext.colorScheme === 'dark';

  return (
    <ActionIcon
      variant="outline"
      color={dark ? 'yellow' : 'blue'}
      onClick={() => colorSchemeContext.onChange(dark ? 'light' : 'dark')}
      title="Toggle color scheme"
    >
      {dark ? (
        <LightMode style={{ width: 18, height: 18 }} />
      ) : (
        <DarkMode style={{ width: 18, height: 18 }} />
      )}
    </ActionIcon>
  );
}