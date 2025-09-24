import styled from 'styled-components/macro'

export const AppContainer = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
`
export const MemeGenContainer = styled.div`
    display: flex;
    flex-direction: column;
    width: 100%;
    max-width: 950px;
    padding: 32px 24px;
    @media screen and (max-width: 768px) {
        width: 85%;
        max-width: 1140;
    }
`
export const Heading = styled.h1`
    color: #35469c;
    font-family: 'open sans';
    font-size: 24px;
    font-weight: bold;
    text-align: center;
    margin-bottom: 16px;
    @media screen and (min-width: 768px) {
        font-size: 36px;
        text-align: left;
    }
`
export const FormMemeContainer = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    @media screen and (min-width: 768px) {
        flex-direction: row-reverse;
    }
`
export const MemeContainer = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: center;
    text-align: center;
    background-image: url(${props => props.bgImage});
    background-size: cover;
    height: 300px;
    padding-left: 10px;
    padding-right: 10px;
    margin-bottom: 50px;
    @media screen and (min-width: 768px) {
    width: 68%;
    margin-top: 5px;
    margin-bottom: 20px;
    }
`
export const TextContent = styled.p`
    color: #ffffff;
    font-size: ${props => props.activeFontSizeId}px;
    font-weight: 600;
    font-family: 'Opne sans';
`
export const MemeGenForm = styled.form`
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    @media screen and (min-width: 768px) {
        width: 400px;
    }
    `
export const Label = styled.label`
   font-size: 12px;
   font-weight: 500;
   font-family: open sans;
   color: #75858e;
   line-height: 1.4;
   margin-bottom: 0px;
`
export const Input = styled.input`
    color: #5a7184;
    background-color: #fff;
    font-family: 'Open Sans';
    height: 40px;
    border: 1px solid #d7dfe9;
    border-radius: 5px;
    padding-top: 12px 14px;
    margin-top: 5px;
    margin-bottom: 20px;
    outline: none;
`
export const Select = styled.select`
    color: #1e293b;
    background-color: #fff;
    font-family: 'Open Sans';
    height: 40px;
    border-radius: 5px;
    border: 1px solid #d7dfe9;
    padding-top: 10px;
    margin-top: 10px;
    margin-bottom: 10px;
    outline: none;
`

export const Option = styled.option`
    font-size: 16px;
    padding: 12px 14px;
`
export const GenButton = styled.button`
    color: #ffffff;
    background-color: #0b69ff;
    font-family: 'Open Sans';
    font-size: 14px;
    font-weight: 600;
    border: none;
    border-radius: 7px;
    min-width: 25px;
    max-width: 150px;
    padding: 12px 14px;
    margin-top: 15px;
    cursor: pointer;
    outline: none;
`
