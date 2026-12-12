
<?php
/**
 * Plugin Name: Om Divyang Care Angular Website
 * Description: Serves the Divyang Care Rainbow Foundation Angular application.
 * Version: 1.0.2
 * Author: Om Divyang Care Rainbow Foundation
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

define( 'DCR_ANGULAR_PLUGIN_DIR', plugin_dir_path( __FILE__ ) );
define( 'DCR_ANGULAR_ASSETS_DIR', DCR_ANGULAR_PLUGIN_DIR . 'assets/' );


/**
 * Register custom WordPress query variables.
 */
function dcr_angular_query_vars( $vars ) {
    $vars[] = 'dcr_angular_app';
    $vars[] = 'dcr_angular_asset';

    return $vars;
}
add_filter( 'query_vars', 'dcr_angular_query_vars' );


/**
 * Register rewrite rule for Angular assets.
 */
function dcr_angular_register_rewrites() {

    add_rewrite_rule(
        '^assets/(.+)$',
        'index.php?dcr_angular_asset=$matches[1]',
        'top'
    );
}
add_action( 'init', 'dcr_angular_register_rewrites' );


/**
 * Serve Angular static assets.
 */
function dcr_angular_serve_asset() {

    $requested = get_query_var( 'dcr_angular_asset' );

    if ( ! $requested ) {
        return;
    }

    $requested = rawurldecode( (string) $requested );

    $requested = str_replace(
        array( "\0", '\\' ),
        '',
        $requested
    );

    $requested = ltrim( $requested, '/' );

    $allowed_extensions = array(
        'css', 'js', 'mjs', 'json', 'map',
        'svg', 'png', 'jpg', 'jpeg', 'webp',
        'gif', 'ico', 'woff', 'woff2', 'ttf',
        'eot', 'txt', 'xml'
    );

    $extension = strtolower(
        pathinfo( $requested, PATHINFO_EXTENSION )
    );

    if ( ! in_array( $extension, $allowed_extensions, true ) ) {
        status_header( 404 );
        exit;
    }

    $base = realpath( DCR_ANGULAR_ASSETS_DIR );

    $file = realpath(
        DCR_ANGULAR_ASSETS_DIR . $requested
    );

    if (
        ! $base ||
        ! $file ||
        strpos( $file, $base . DIRECTORY_SEPARATOR ) !== 0 ||
        ! is_file( $file )
    ) {
        status_header( 404 );
        exit;
    }

    $mime = function_exists( 'mime_content_type' )
        ? mime_content_type( $file )
        : false;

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


/**
 * Disable WordPress canonical redirects for Angular requests.
 */
function dcr_angular_disable_canonical_redirect( $url ) {

    if ( get_query_var( 'dcr_angular_app' ) ) {
        return false;
    }

    return $url;
}
add_filter(
    'redirect_canonical',
    'dcr_angular_disable_canonical_redirect'
);


/**
 * Serve Angular application for all public URLs.
 */
function dcr_angular_serve_app() {

    $request_uri = isset( $_SERVER['REQUEST_URI'] )
        ? wp_unslash( $_SERVER['REQUEST_URI'] )
        : '/';

    $request_path = wp_parse_url(
        $request_uri,
        PHP_URL_PATH
    );

    $home_path = wp_parse_url(
        home_url( '/' ),
        PHP_URL_PATH
    );

    if ( ! is_string( $request_path ) ) {
        return;
    }

    $request_path = '/' . ltrim( $request_path, '/' );

    $home_path = is_string( $home_path )
        ? '/' . trim( $home_path, '/' )
        : '/';

    if ( $home_path === '//' || $home_path === '' ) {
        $home_path = '/';
    }

    // Preserve WordPress administration and system endpoints.
    $excluded_paths = array(
        'wp-admin',
        'wp-login.php',
        'wp-json',
        'wp-content',
        'wp-includes',
        'wp-cron.php',
        'xmlrpc.php',
        'robots.txt',
        'favicon.ico'
    );

    foreach ( $excluded_paths as $excluded ) {

        if (
            preg_match(
                '#^/' . preg_quote( $excluded, '#' ) . '(/|$)#i',
                $request_path
            )
        ) {
            return;
        }
    }

    // Serve Angular for all remaining public URLs.
    $force_angular = get_query_var( 'dcr_angular_app' );

    if ( is_admin() && ! $force_angular ) {
        return;
    }

    $index = DCR_ANGULAR_ASSETS_DIR . 'index.html';

    if ( ! is_readable( $index ) ) {

        status_header( 503 );

        wp_die(
            'Angular website files have not been deployed.',
            'Deployment pending',
            array(
                'response' => 503
            )
        );
    }

    $html = file_get_contents( $index );

    if ( $html === false ) {

        status_header( 500 );

        wp_die(
            'Unable to read Angular index.html.',
            'Angular application error',
            array(
                'response' => 500
            )
        );
    }

    $asset_url = trailingslashit(
        plugins_url( 'assets/', __FILE__ )
    );

    // Rewrite JavaScript and CSS references to the plugin assets folder.
    $html = preg_replace_callback(
        '/(src|href)=(["\'])(\/?[^"\']+\.(?:js|mjs|css)(?:\?[^"\']*)?)\2/i',

        function ( $matches ) use ( $asset_url ) {

            return $matches[1] . '=' . $matches[2] .
                esc_url(
                    $asset_url . ltrim( $matches[3], '/' )
                ) .
                $matches[2];
        },

        $html
    );

    status_header( 200 );

    header(
        'Content-Type: text/html; charset=' .
        get_bloginfo( 'charset' )
    );

    header( 'X-Content-Type-Options: nosniff' );

    echo $html;
    exit;
}
add_action(
    'template_redirect',
    'dcr_angular_serve_app',
    1
);


/**
 * Plugin activation.
 */
function dcr_angular_activate() {

    dcr_angular_register_rewrites();

    flush_rewrite_rules();
}
register_activation_hook(
    __FILE__,
    'dcr_angular_activate'
);


/**
 * Plugin deactivation.
 */
function dcr_angular_deactivate() {

    flush_rewrite_rules();
}
register_deactivation_hook(
    __FILE__,
    'dcr_angular_deactivate'
);
