import {Component} from 'react'

import {
  AppContainer,
  MemeGenContainer,
  Heading,
  FormMemeContainer,
  MemeContainer,
  TextContent,
  MemeGenForm,
  Label,
  Input,
  Select,
  Option,
  GenButton,
} from './styledComponents'

const fontSizesOptionsList = [
  {
    optionId: '8',
    displayText: '8',
  },
  {
    optionId: '12',
    displayText: '12',
  },
  {
    optionId: '16',
    displayText: '16',
  },
  {
    optionId: '20',
    displayText: '20',
  },
  {
    optionId: '24',
    displayText: '24',
  },
  {
    optionId: '28',
    displayText: '28',
  },
  {
    optionId: '32',
    displayText: '32',
  },
]
// Write your code here
class MemeGenerator extends Component {
  state = {
    bgImgUrlInput: '',
    topTextInput: '',
    bottomTextInput: '',
    activeFontOptionId: fontSizesOptionsList[0].optionId,
    bgImgUrl: '',
    topText: '',
    bottomText: '',
    activeFontSizeId: '',
  }

  onChangeBgImg = event => {
    this.setState({bgImgUrlInput: event.target.value})
  }

  onChangeTopTextInput = event => {
    this.setState({topTextInput: event.target.value})
  }

  onChangeBottomTextInput = event => {
    this.setState({bottomTextInput: event.target.value})
  }

  onChangeFontOptionId = event => {
    this.setState({activeFontOptionId: event.target.value})
  }

  onGenerateMeme = event => {
    event.preventDefault()
    const {bgImgUrlInput, topTextInput, bottomTextInput, activeFontOptionId} =
      this.state

    this.setState({
      topText: topTextInput,
      bottomText: bottomTextInput,
      bgImgUrl: bgImgUrlInput,
      activeFontSizeId: activeFontOptionId,
    })
  }

  renderMemeGenForm = () => {
    const {activeFontOptionId, bgImgUrlInput, topTextInput, bottomTextInput} =
      this.state

    return (
      <MemeGenForm onSubmit={this.onGenerateMeme}>
        <Label htmlFor="bgImgUrl">Image URL</Label>
        <Input
          type="text"
          id="bgImgUrl"
          value={bgImgUrlInput}
          onChange={this.onChangeBgImg}
          placeholder="Enter the Image URL"
        />
        <Label htmlFor="topText">Top Text</Label>
        <Input
          type="text"
          id="topText"
          value={topTextInput}
          onChange={this.onChangeTopTextInput}
          placeholder="Enter the Top Text"
        />
        <Label htmlFor="bottomText">Bottom Text</Label>
        <Input
          type="text"
          id="bottomText"
          value={bottomTextInput}
          onChange={this.onChangeBottomTextInput}
          placeholder="Enter the Bottom Text"
        />
        <Label htmlFor="select">Font Size</Label>
        <Select
          id="select"
          value={activeFontOptionId}
          onChange={this.onChangeFontOptionId}
        >
          {fontSizesOptionsList.map(eachOption => (
            <Option key={eachOption.optionId} value={eachOption.optionId}>
              {eachOption.displayText}
            </Option>
          ))}
        </Select>
        <GenButton type="onSubmit">Generate</GenButton>
      </MemeGenForm>
    )
  }

  renderMeme = () => {
    const {bgImgUrl, topText, bottomText, activeFontSizeId} = this.state
    return (
      <MemeContainer data-testid="meme" bgImage={bgImgUrl}>
        <TextContent activeFontSizeId={activeFontSizeId}>{topText}</TextContent>
        <TextContent activeFontSizeId={activeFontSizeId}>
          {bottomText}
        </TextContent>
      </MemeContainer>
    )
  }

  render() {
    return (
      <AppContainer>
        <MemeGenContainer>
          <Heading>Meme Generator</Heading>
          <FormMemeContainer>
            {this.renderMeme()}
            {this.renderMemeGenForm()}
          </FormMemeContainer>
        </MemeGenContainer>
      </AppContainer>
    )
  }
}

export default MemeGenerator
