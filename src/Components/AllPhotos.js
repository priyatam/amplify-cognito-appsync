import React, { Component } from 'react';
import { Icon, Table, Button, Loader } from 'semantic-ui-react';

import { generateClient } from 'aws-amplify/data';
import { getUrl } from 'aws-amplify/storage';

const client = generateClient();

/**
 * Replaces the react-apollo `graphql(QueryListPictures)` HOC with a Gen 2
 * real-time subscription. observeQuery() emits the full, owner-scoped list and
 * keeps it live as records are created (so new uploads appear automatically),
 * preserving the original "immediate fetch shows the record" behavior.
 */
class AllPhotos extends Component {
  state = { photos: [] };

  componentDidMount() {
    this.subscription = client.models.Picture.observeQuery().subscribe({
      next: ({ items }) => this.setState({ photos: items }),
      error: (err) => console.error(err),
    });
  }

  componentWillUnmount() {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }

  async handleDownload(photo) {
    try {
      const { file } = photo;
      if (!file || !file.key) return;
      const { url } = await getUrl({ path: file.key });
      window.open(url.toString());
    } catch (err) {
      console.error(err);
    }
  }

  render() {
    const photos = [].concat(this.state.photos).sort((a, b) =>
      (b.createdAt || '').localeCompare(a.createdAt || '')
    );

    return (
      <React.Fragment>
        <Table celled={true}>
          <Table.Header>
            <Table.Row>
              <Table.HeaderCell>
                <Icon name={'key'} /> Id
              </Table.HeaderCell>
              <Table.HeaderCell>
                <Icon name={'info'} /> Receipt name
              </Table.HeaderCell>
              <Table.HeaderCell>
                <Icon name={'calendar'} />Created at
              </Table.HeaderCell>
              <Table.HeaderCell>
                <Icon name={'download'} />Download
              </Table.HeaderCell>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {photos.map((photo) => (
              <Table.Row key={photo.id}>
                <Table.Cell>{photo.file && photo.id}</Table.Cell>
                <Table.Cell>{photo.name}</Table.Cell>
                <Table.Cell>{photo.file && photo.createdAt}</Table.Cell>
                <Table.Cell>
                  {photo.file ? (
                    <Button
                      icon
                      labelPosition="right"
                      onClick={this.handleDownload.bind(this, photo)}
                    >
                      <Icon name="download" />
                      Download
                    </Button>
                  ) : (
                    <Loader inline="centered" active size="tiny" />
                  )}
                </Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table>
      </React.Fragment>
    );
  }
}

export default AllPhotos;
