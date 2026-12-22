<?php
if(!defined('ABSPATH'))exit;
function mfpp_ticket_pdf($r,$m,$d,$f,$status){
 $logo=file_get_contents(__DIR__.'/ticket-logo.jpg');$sz=getimagesize(__DIR__.'/ticket-logo.jpg');
 $esc=function($s){$s=preg_replace('/[\x00-\x1f]/u',' ',(string)$s);$s=iconv('UTF-8','Windows-1252//TRANSLIT//IGNORE',$s);return str_replace(['\\','(',')'],['\\\\','\\(','\\)'],$s);};
 $c="0.03 0.33 0.39 rg 0 470 420 125 re f\n"; $w=70;$h=$w*$sz[1]/$sz[0];$c.="q $w 0 0 $h 24 ".(580-$h)." cm /Logo Do Q\n";
 $put=function($x,$y,$size,$s,$color='0.08 0.20 0.25')use(&$c,$esc){$c.="$color rg BT /F1 $size Tf $x $y Td (".$esc($s).") Tj ET\n";};
 $put(110,550,17,'MFPP | Direction médicale','1 1 1');$put(110,528,12,'Ticket de prise en charge','1 1 1');$put(24,486,11,'MFPP-MED-'.substr($r['created_at'],0,4).'-'.sprintf('%06d',$r['id']),'1 1 1');
 $y=445;foreach(['Matricule'=>$m['member_no']??'','Adhérent'=>trim(($m['first_name']??'').' '.($m['last_name']??'')),'Bénéficiaire'=>trim(($d['first_name']??'').' '.($d['last_name']??'')),'Structure'=>$f['name']??'','Date orientation'=>mfpp_display_date($r['orientation']),'Type de soins'=>$r['kind'],'Urgence'=>$r['urgency'],'Statut'=>$status,'Médecin'=>$r['doctor'],'Contact'=>$r['phone']] as $k=>$v){$put(24,$y,9,$k,'0.15 0.40 0.45');$lines=explode("\n",wordwrap((string)$v,43,"\n",true));foreach(array_slice($lines,0,2) as $line){$put(135,$y,10,$line);$y-=13;}$y-=9;}
 $put(24,45,9,'Document confidentiel - usage interne MFPP');$put(24,30,8,'Ce ticket ne constitue pas une garantie de paiement.');
 $o=[1=>'<< /Type /Catalog /Pages 2 0 R >>',2=>'<< /Type /Pages /Kids [3 0 R] /Count 1 >>',3=>'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 420 595] /Resources << /Font << /F1 4 0 R >> /XObject << /Logo 6 0 R >> >> /Contents 5 0 R >>',4=>'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>',5=>'<< /Length '.strlen($c)." >>\nstream\n$c\nendstream",6=>'<< /Type /XObject /Subtype /Image /Width '.$sz[0].' /Height '.$sz[1].' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '.strlen($logo)." >>\nstream\n".$logo."\nendstream"];
 $pdf="%PDF-1.4\n";$offset=[0];foreach($o as $i=>$v){$offset[$i]=strlen($pdf);$pdf.="$i 0 obj\n$v\nendobj\n";}$x=strlen($pdf);$pdf.="xref\n0 7\n0000000000 65535 f \n";for($i=1;$i<=6;$i++)$pdf.=sprintf("%010d 00000 n \n",$offset[$i]);return $pdf."trailer\n<< /Size 7 /Root 1 0 R >>\nstartxref\n$x\n%%EOF\n";
}
