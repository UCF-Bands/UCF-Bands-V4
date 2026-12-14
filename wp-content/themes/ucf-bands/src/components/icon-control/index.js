/**
 * Icon control
 *
 * @since 4.0.0
 */

import {
	BaseControl,
	Button,
	useBaseControlProps,
} from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import { close as closeIcon } from '@wordpress/icons';
import { Stack } from '@wordpress/ui';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { useIcon } from '../../utils/icons';
import IconSearch from '../icon-search';

/**
 * Font Awesome icon picker control.
 *
 * Shows the selected icon with a reset button. If no icon is selected, shows
 * an icon search field instead.
 *
 * @since 4.0.0
 *
 * @param {Object}   props             Component props.
 * @param {Function} props.onChange    Called with `{ name, prefix }` when an icon is selected or reset.
 * @param {string}   props.prefixValue Selected icon's Font Awesome prefix (e.g. `fas`).
 * @param {string}   props.nameValue   Selected icon's Font Awesome name (e.g. `music`).
 *
 * @return {Element} Icon preview with reset button, or icon search field.
 */
const IconControl = ( { onChange, prefixValue, nameValue } ) => {
	const { baseControlProps } = useBaseControlProps( {
		label: __( 'Icon', 'ucf' ),
	} );
	const icon = useIcon( prefixValue, nameValue );

	return prefixValue && nameValue ? (
		<BaseControl { ...baseControlProps }>
			<Stack justify="flex-start" align="center" direction="row" gap="sm">
				{ icon && <FontAwesomeIcon icon={ icon } size="xl" /> }
				<span>{ nameValue }</span>
				<Button
					onClick={ () => onChange( { name: '', prefix: '' } ) }
					type=""
					icon={ closeIcon }
					isDestructive
					style={ { marginLeft: 'auto' } }
				>
					{ __( 'Clear', 'ucf' ) }
				</Button>
			</Stack>
		</BaseControl>
	) : (
		<IconSearch onChange={ onChange } showLabel />
	);
};

export default IconControl;
