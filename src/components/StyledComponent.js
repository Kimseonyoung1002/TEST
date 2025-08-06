import React from 'react';
import styled, {keyframe} from 'styled-components';


export default function StyledComponent() {

const Wrap = styled.section `
background: #ccc;
width: ${(props) => props.width || '1000px'} 
height:200px;

color: ${(props) => props.color || 'blue'}
`




}