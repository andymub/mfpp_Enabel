<?php
if (!defined('ABSPATH')) exit;
function mfpp_feedback($message,$type='success') {
    $kind=$type==='error'?'error':(preg_match('/supprim/i',$message)?'delete':(preg_match('/modifi|mise? à jour|corrig|statut|paramètre/i',$message)?'update':'create'));
    echo '<div class="notice notice-'.($kind==='error'?'error':'success').' mfpp-feedback" data-kind="'.esc_attr($kind).'"><p>'.esc_html($message).'</p></div>';
}
add_action('admin_enqueue_scripts',function(){
    $page=sanitize_key($_GET['page']??'');
    if(strpos($page,'mfpp-')!==0 || !MFPP_Mutuelle_Manager::member_access())return;
    wp_enqueue_style('mfpp-feedback',plugins_url('feedback.css',__FILE__),[], '3.9.0');
    wp_enqueue_script('mfpp-feedback',plugins_url('feedback.js',__FILE__),[], '3.9.0',true);
});
