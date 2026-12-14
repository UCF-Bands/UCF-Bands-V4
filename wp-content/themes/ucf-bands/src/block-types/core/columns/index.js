/**
 * Core columns block
 *
 * @since 4.0.0
 */

import clsx from 'clsx';
import { InspectorControls } from '@wordpress/block-editor';
import { PanelBody } from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import { RadioGroupControl, Stack, SwitchControl } from '@wordpress/ui';
import { registerBlockExtension } from '@10up/block-components/api/register-block-extension';

import './style.scss';
import './index.scss';

const BLOCK_NAME = 'core/columns';

const attributes = {
	ucfHSpacing: {
		type: 'string',
		default: '',
	},
	ucfVSpacing: {
		type: 'string',
		default: '',
	},
	ucfReverse: {
		type: 'boolean',
		default: false,
	},
}

function BlockEdit( props ) {
	const { attributes, setAttributes } = props;
	const { ucfHSpacing, ucfVSpacing, ucfReverse } = attributes;

	return (
		<>
			<InspectorControls>
				<PanelBody title={ __( 'Spacing & Order', 'ucf' ) }>
					<Stack direction="column" gap="xl">
						<RadioGroupControl
							label={ __( 'Horizontal Spacing', 'ucf' ) }
							items={ [
								{ label: __( 'None', 'ucf' ), value: 'none' },
								{
									label: __( 'Medium', 'ucf' ),
									value: 'medium',
								},
								{ label: __( 'Default', 'ucf' ), value: '' },
							] }
							value={ ucfHSpacing }
							onValueChange={ ( value ) =>
								setAttributes( { ucfHSpacing: value } )
							}
						/>
						<RadioGroupControl
							label={ __( 'Vertical Spacing', 'ucf' ) }
							items={ [
								{
									label: __( 'Medium', 'ucf' ),
									value: 'medium',
								},
								{ label: __( 'Default', 'ucf' ), value: '' },
							] }
							value={ ucfVSpacing }
							onValueChange={ ( value ) =>
								setAttributes( { ucfVSpacing: value } )
							}
						/>
						<SwitchControl
							label={ __( 'Reverse mobile column order', 'ucf' ) }
							checked={ ucfReverse }
							onCheckedChange={ ( value ) =>
								setAttributes( { ucfReverse: value } )
							}
						/>
					</Stack>
				</PanelBody>
			</InspectorControls>
		</>
	);
}

function classNameGenerator( { ucfHSpacing, ucfVSpacing, ucfReverse } ) {
	return clsx( {
		[ `ucf--columns--h-spacing-${ ucfHSpacing }` ]: ucfHSpacing,
		[ `ucf--columns--v-spacing-${ ucfVSpacing }` ]: ucfVSpacing,
		'ucf--columns--reverse': ucfReverse,
	} );
}

registerBlockExtension( BLOCK_NAME, {
	extensionName: 'icon',
	attributes,
	classNameGenerator,
	Edit: BlockEdit,
} );
