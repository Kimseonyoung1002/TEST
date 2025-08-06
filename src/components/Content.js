import React from 'react';
import styles from './myStyle.module.css';

function Content() {
    return (


     <div className={styles.box}>
       <h2 className={styles.title}>css module로 스타일</h2>
      <p>컴포넌트로 만들어진 본문영역</p>
     </div>
    )
}


export default Content;