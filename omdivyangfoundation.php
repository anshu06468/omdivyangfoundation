<?php
/**
 * Plugin Name: Om Divyang Care Angular Website
 * Description: Serves the Divyang Care Rainbow Foundation Angular application as the public-facing website.
 * Version: 1.0.0
 * Author: Om Divyang Care Rainbow Foundation
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'DCR_ANGULAR_PLUGIN_DIR', plugin_dir_path( __FILE__ ) );
define( 'DCR_ANGULAR_ASSETS_DIR', DCR_ANGULAR_PLUGIN_DIR . 'assets/' );

function dcr_angular_register_rewrites() {
	// Serve Angular build files (images, JS, CSS, fonts) from this plugin.
	add_rewrite_rule(
		'^assets/(.+)$',
		'index.php?dcr_angular_asset=$matches[1]',
		'top'
	);

	// Send public-facing paths to Angular, while leaving WordPress system paths alone.
	add_rewrite_rule(
		'^(?!wp-admin(?:/|$)|wp-login\.php$|wp-json(?:/|$)|wp-content(?:/|$)|wp-includes(?:/|$)|wp-cron\.php$|xmlrpc\.php$|robots\.txt$|favicon\.ico$)(.*)$',
		'index.php?dcr_angular_app=1',
		'top'
	);
}
add_action( 'init', 'dcr_angular_register_rewrites' );

function dcr_angular_query_vars( $vars ) {
	$vars[] = 'dcr_angular_app';
	$vars[] = 'dcr_angular_asset';
	return $vars;
}
add_filter( 'query_vars', 'dcr_angular_query_vars' );

function dcr_angular_serve_asset() {
	$requested = get_query_var( 'dcr_angular_asset' );
	if ( ! $requested ) {
		return false;
	}

	$requested = rawurldecode( (string) $requested );
	$requested = str_replace( array( "\0", '\\' ), '', $requested );
	$requested = ltrim( $requested, '/' );

	$allowed_extensions = array(
		'css', 'js', 'mjs', 'json', 'map', 'svg',
		'png', 'jpg', 'jpeg', 'webp', 'gif', 'ico',
		'woff', 'woff2', 'ttf', 'eot', 'txt', 'xml',
	);

	$extension = strtolower( pathinfo( $requested, PATHINFO_EXTENSION ) );
	if ( ! in_array( $extension, $allowed_extensions, true ) ) {
		status_header( 404 );
		exit;
	}

	$base = realpath( DCR_ANGULAR_ASSETS_DIR );
	$file = realpath( DCR_ANGULAR_ASSETS_DIR . $requested );

	if ( ! $base || ! $file || strpos( $file, $base . DIRECTORY_SEPARATOR ) !== 0 || ! is_file( $file ) ) {
		status_header( 404 );
		exit;
	}

	$mime = function_exists( 'mime_content_type' ) ? mime_content_type( $file ) : false;
	if ( ! $mime ) {
		$mime = 'application/octet-stream';
	}

	nocache_headers();
	header( 'X-Content-Type-Options: nosniff' );
	header( 'Content-Type: ' . $mime );
	header( 'Content-Length: ' . filesize( $file ) );
	readfile( $file );
	exit;
}
add_action( 'template_redirect', 'dcr_angular_serve_asset', 0 );

function dcr_angular_disable_canonical_redirect( $redirect_url ) {
	if ( get_query_var( 'dcr_angular_app' ) ) {
		return false;
	}
	return $redirect_url;
}
add_filter( 'redirect_canonical', 'dcr_angular_disable_canonical_redirect' );

function dcr_angular_serve_app() {
	if ( ! get_query_var( 'dcr_angular_app' ) ) {
		return;
	}

	$index_file = DCR_ANGULAR_ASSETS_DIR . 'index.html';
	if ( ! is_readable( $index_file ) ) {
		status_header( 503 );
		wp_die(
			'The Angular website files have not been deployed yet. Please try again later.',
			'Website deployment pending',
			array( 'response' => 503 )
		);
	}

	$html = file_get_contents( $index_file );
	$asset_url = trailingslashit( plugins_url( 'assets/', __FILE__ ) );

	// Angular's index refers to its generated JS/CSS files by relative filename.
	// Prefix those references with the plugin's public asset URL. Keep the root
	// base href intact so Angular Router continues to use /about, /team, etc.
	$html = preg_replace_callback(
		'/(src|href)=(["\'])(?!https?:|\/\/|data:|#|\/)([^"\']+)\2/i',
		function ( $matches ) use ( $asset_url ) {
			$path = ltrim( $matches[3], '/' );
			return $matches[1] . '=' . $matches[2] . esc_url( $asset_url . $path ) . $matches[2];
		},
		$html
	);

	status_header( 200 );
	header( 'Content-Type: text/html; charset=' . get_bloginfo( 'charset' ) );
	header( 'X-Content-Type-Options: nosniff' );
	echo $html;
	exit;
}
add_action( 'template_redirect', 'dcr_angular_serve_app', 1 );

function dcr_angular_activate() {
	dcr_angular_register_rewrites();
	flush_rewrite_rules();
}
register_activation_hook( __FILE__, 'dcr_angular_activate' );

function dcr_angular_deactivate() {
	flush_rewrite_rules();
}
register_deactivation_hook( __FILE__, 'dcr_angular_deactivate' );
