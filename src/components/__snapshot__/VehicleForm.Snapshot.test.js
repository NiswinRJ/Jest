import { render } from '@testing-library/react';
import VehicleForm from '../VehicleForm';   
 
test('matches snapshot', () => {
  const { asFragment } = render(<VehicleForm />);
  expect(asFragment()).toMatchSnapshot();
});
