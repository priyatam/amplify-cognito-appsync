import React, { Component } from 'react';
import { v4 as uuid } from 'uuid';
import { Form, Icon } from 'semantic-ui-react';

import { generateClient } from 'aws-amplify/data';
import { uploadData } from 'aws-amplify/storage';
import { fetchAuthSession } from 'aws-amplify/auth';

const client = generateClient();

/**
 * Behavior preserved from the original AppSync/Apollo version:
 *  - upload the selected file to S3 under `private/{identityId}/<uuid>.<ext>`
 *  - create a Picture record referencing that S3 object
 * Apollo's optimistic cache update is no longer needed: AllPhotos uses
 * observeQuery(), so the new record streams into the list automatically.
 */
class AddPhoto extends Component {
  constructor(props) {
    super(props);
    this.state = this.getInitialState();
    this.fileInput = {};
    this.handleSubmit = this.handleSubmit.bind(this);
    this.handleChange = this.handleChange.bind(this);
  }

  getInitialState = () => ({
    name: '',
    file: undefined,
    lastUpdate: new Date().toISOString(),
  });

  handleChange(field, event) {
    const {
      target: { value, files },
    } = event;
    const [file] = files || [];
    this.setState({ [field]: file || value });
  }

  async handleSubmit(e) {
    e.preventDefault();

    const visibility = 'private';
    const { name, file: selectedFile } = this.state;

    let file;

    if (selectedFile) {
      const { identityId } = await fetchAuthSession();
      const { name: fileName, type: mimeType } = selectedFile;
      const [, , , extension] = /([^.]+)(\.(\w+))?$/.exec(fileName);
      const key = `private/${identityId}/${uuid()}${extension && '.'}${extension}`;

      await uploadData({
        path: key,
        data: selectedFile,
        options: { contentType: mimeType },
      }).result;

      file = { key };
    }

    await client.models.Picture.create({ name, visibility, file });

    this.setState(this.getInitialState(), () => {
      this.fileInput.value = '';
    });
  }

  render() {
    const isSubmitEnabled =
      this.state.name !== '' && this.state.file !== undefined;
    return (
      <fieldset>
        <Form onSubmit={this.handleSubmit}>
          <Form.Group>
            <Form.Input
              label="Receipt name"
              type="text"
              placeholder="Title"
              value={this.state.name}
              onChange={this.handleChange.bind(this, 'name')}
            />
            <Form.Input
              key={this.state.lastUpdate}
              label="Receipt to upload (jpg, png)"
              type="file"
              onChange={this.handleChange.bind(this, 'file')}
            />
            <Form.Button
              icon
              labelPosition="right"
              label="&#9736;"
              type="submit"
              disabled={!isSubmitEnabled}
            >
              <Icon name="upload" />
              Upload
            </Form.Button>
          </Form.Group>
        </Form>
      </fieldset>
    );
  }
}

export default AddPhoto;
