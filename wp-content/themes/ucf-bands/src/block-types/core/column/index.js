/**
 * Core column block
 *
 * @since 4.0.0
 */

import { addFilter } from '@wordpress/hooks';

import './style.scss';

const BLOCK_NAME = 'core/column';

const addExtraSaveProps = ( props, blockType, attributes ) => {
	if ( BLOCK_NAME !== blockType.name ) {
		return props;
	}

	if ( attributes?.width ) {
		console.log( 'COLUMN BLOCK WIDTH', attributes.width );
		props[ 'data-ucf-width' ] = attributes.width;
	}

	// console.log( 'PROPS', props );
	// console.log( 'Block Type', blockType );
	// console.log( 'ATTRS', attributes );
	return props;
};

addFilter(
	'blocks.getSaveContent.extraProps',
	'ucf/column/add-extra-save-props',
	addExtraSaveProps
);
