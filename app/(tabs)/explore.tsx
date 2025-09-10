import LottieView from 'lottie-react-native';
import * as React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import {
  Avatar,
  Badge,
  Button,
  Caption,
  Card,
  Checkbox,
  Chip,
  Divider,
  FAB,
  IconButton,
  List,
  Provider as PaperProvider,
  Paragraph,
  ProgressBar,
  RadioButton,
  Snackbar,
  Surface,
  Switch,
  Text,
  TextInput,
  Title
} from 'react-native-paper';

export default function ExploreScreen() {
  const [switchValue, setSwitchValue] = React.useState(false);
  const [checkboxValue, setCheckboxValue] = React.useState(false);
  const [radioValue, setRadioValue] = React.useState('option1');
  const [textInputValue, setTextInputValue] = React.useState('');
  const [progress, setProgress] = React.useState(0.3);
  const [snackbarVisible, setSnackbarVisible] = React.useState(false);
  const [favorited, setFavorited] = React.useState(false);
  const lottieRef = React.useRef<LottieView>(null);

  const onToggleFavorite = () => {
    setFavorited((prev) => !prev);
    requestAnimationFrame(() => {
      lottieRef.current?.reset();
      lottieRef.current?.play();
    });
  };

  const showSnackbar = () => {
    setSnackbarVisible(true);
  };

  const handleDownload = () => {
    console.log('Download clicked');
    showSnackbar();
  };

  const handleShare = () => {
    console.log('Share clicked');
    showSnackbar();
  };

  const handleSave = () => {
    console.log('Save clicked');
    showSnackbar();
  };

  const handleLearnMore = () => {
    console.log('Learn more clicked');
    showSnackbar();
  };

  const handleGetStarted = () => {
    console.log('Get started clicked');
    showSnackbar();
  };

  return (
    <PaperProvider>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <Surface style={styles.headerSurface} elevation={2}>
          <Title style={styles.headerTitle}>React Native Paper Components</Title>
          <Paragraph style={styles.headerSubtitle}>
            Comprehensive showcase of Material Design components
          </Paragraph>
        </Surface>

        {/* Form Controls Section */}
        <View style={styles.section}>
          <Text variant="headlineSmall" style={styles.sectionTitle}>Form Controls</Text>
          <Card style={styles.card}>
            <Card.Content>
              <View style={styles.formRow}>
                <Text>Switch</Text>
                <Switch value={switchValue} onValueChange={setSwitchValue} />
              </View>
              <Divider style={styles.divider} />

              <View style={styles.formRow}>
                <Text>Checkbox</Text>
                <Checkbox
                  status={checkboxValue ? 'checked' : 'unchecked'}
                  onPress={() => setCheckboxValue(!checkboxValue)}
                />
              </View>
              <Divider style={styles.divider} />

              <View style={styles.radioGroup}>
                <Text style={styles.radioLabel}>Radio Buttons</Text>
                <RadioButton.Group onValueChange={setRadioValue} value={radioValue}>
                  <View style={styles.radioItem}>
                    <RadioButton value="option1" />
                    <Text>Option 1</Text>
                  </View>
                  <View style={styles.radioItem}>
                    <RadioButton value="option2" />
                    <Text>Option 2</Text>
                  </View>
                </RadioButton.Group>
              </View>
              <Divider style={styles.divider} />

              <TextInput
                label="Text Input"
                value={textInputValue}
                onChangeText={setTextInputValue}
                mode="outlined"
                style={styles.textInput}
              />
            </Card.Content>
          </Card>
        </View>

        {/* Progress Section */}
        <View style={styles.section}>
          <Text variant="headlineSmall" style={styles.sectionTitle}>Progress & Feedback</Text>
          <Card style={styles.card}>
            <Card.Content>
              <Text>Progress Bar</Text>
              <ProgressBar progress={progress} color="#6200ea" style={styles.progressBar} />
              <Button
                mode="outlined"
                onPress={() => setProgress(Math.random())}
                style={styles.button}
              >
                Random Progress
              </Button>
            </Card.Content>
          </Card>
        </View>

        {/* Interactive Card with Lottie */}
        <View style={styles.section}>
          <Text variant="headlineSmall" style={styles.sectionTitle}>Interactive Card</Text>
          <Card style={styles.interactiveCard}>
            <Card.Cover source={{ uri: 'https://images.unsplash.com/photo-1519183071298-a2962be96f83?q=80&w=1200&auto=format&fit=crop' }} />
            <Card.Content style={styles.cardContent}>
              <Title>Vintage Camera</Title>
              <Paragraph>Professional camera with vintage design</Paragraph>
              <View style={styles.cardActions}>
                <Button mode="contained" icon="cart" onPress={showSnackbar}>
                  Add to Cart
                </Button>
                <IconButton
                  icon={favorited ? 'heart' : 'heart-outline'}
                  selected={favorited}
                  onPress={onToggleFavorite}
                  size={24}
                />
              </View>
            </Card.Content>

            {/* Lottie overlay */}
            <View pointerEvents="none" style={styles.lottieOverlay}>
              <LottieView
                ref={lottieRef}
                source={require('../../assets/animations/like.json')}
                loop={false}
                autoPlay={false}
                style={{ width: 80, height: 80 }}
              />
            </View>
          </Card>
        </View>

        {/* List Section */}
        <View style={styles.section}>
          <Text variant="headlineSmall" style={styles.sectionTitle}>List Components</Text>
          <Card style={styles.card}>
            <List.Item
              title="Settings"
              description="App preferences and configuration"
              left={(props) => <Avatar.Icon {...props} icon="cog" />}
              right={(props) => <IconButton {...props} icon="chevron-right" />}
            />
            <Divider />
            <List.Item
              title="Notifications"
              description="Manage your notification preferences"
              left={(props) => <Avatar.Icon {...props} icon="bell" />}
              right={(props) => <Badge>3</Badge>}
            />
            <Divider />
            <List.Item
              title="Help & Support"
              description="Get help and contact support"
              left={(props) => <Avatar.Icon {...props} icon="help-circle" />}
              right={(props) => <IconButton {...props} icon="chevron-right" />}
            />
          </Card>
        </View>

        {/* Chips Section */}
        <View style={styles.section}>
          <Text variant="headlineSmall" style={styles.sectionTitle}>Chips & Tags</Text>
          <View style={styles.chipContainer}>
            <Chip icon="camera" mode="flat" style={styles.chip}>Photography</Chip>
            <Chip icon="headphones" mode="outlined" style={styles.chip}>Audio</Chip>
            <Chip icon="watch" mode="flat" style={styles.chip}>Wearables</Chip>
            <Chip icon="gamepad-variant" mode="outlined" style={styles.chip}>Gaming</Chip>
            <Chip icon="star" mode="flat" style={styles.chip}>Featured</Chip>
            <Chip icon="fire" mode="outlined" style={styles.chip}>Trending</Chip>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.section}>
          <Text variant="headlineSmall" style={styles.sectionTitle}>Action Buttons</Text>
          <View style={styles.buttonContainer}>
            <Button
              mode="contained"
              icon="download"
              style={styles.button}
              onPress={handleDownload}
            >
              Download
            </Button>
            <Button
              mode="outlined"
              icon="share"
              style={styles.button}
              onPress={handleShare}
            >
              Share
            </Button>
            <Button
              mode="text"
              icon="bookmark"
              style={styles.button}
              onPress={handleSave}
            >
              Save
            </Button>
          </View>
        </View>

        {/* Info Card */}
        <View style={styles.section}>
          <Card style={styles.infoCard}>
            <Card.Content>
              <Title>About React Native Paper</Title>
              <Paragraph>
                React Native Paper is a Material Design component library for React Native.
                It provides a comprehensive set of components that follow Google's Material Design guidelines.
              </Paragraph>
              <Caption style={styles.caption}>
                This demo showcases the integration with Lottie animations for enhanced user experience.
              </Caption>
            </Card.Content>
            <Card.Actions>
              <Button mode="text" onPress={handleLearnMore}>Learn More</Button>
              <Button mode="contained" onPress={handleGetStarted}>Get Started</Button>
            </Card.Actions>
          </Card>
        </View>
      </ScrollView>

      <FAB
        icon="plus"
        style={styles.fab}
        onPress={showSnackbar}
        label="Add Item"
      />

      <Snackbar
        visible={snackbarVisible}
        onDismiss={() => setSnackbarVisible(false)}
        duration={2000}
        action={{
          label: 'Undo',
          onPress: () => { },
        }}
      >
        Action completed!
      </Snackbar>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  headerSurface: {
    padding: 20,
    margin: 16,
    borderRadius: 12,
    backgroundColor: '#6200ea',
  },
  headerTitle: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  headerSubtitle: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 16,
  },
  section: {
    marginBottom: 24,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    marginBottom: 12,
    color: '#333',
    fontWeight: '600',
  },
  card: {
    marginTop: 8,
  },
  interactiveCard: {
    marginTop: 8,
    position: 'relative',
  },
  cardContent: {
    padding: 16,
  },
  cardActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },
  lottieOverlay: {
    position: 'absolute',
    top: 8,
    right: 8,
  },
  formRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  divider: {
    marginVertical: 8,
  },
  radioGroup: {
    paddingVertical: 8,
  },
  radioLabel: {
    marginBottom: 8,
    fontSize: 16,
  },
  radioItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
  },
  textInput: {
    marginTop: 8,
  },
  progressBar: {
    marginVertical: 8,
  },
  button: {
    marginTop: 8,
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 8,
  },
  chip: {
    marginBottom: 8,
  },
  buttonContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginTop: 8,
  },
  infoCard: {
    marginTop: 8,
  },
  caption: {
    marginTop: 8,
    fontStyle: 'italic',
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: '#6200ea',
  },
});