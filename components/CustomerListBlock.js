import React from 'react';
import {
  Icon,
  Pressable,
  SimpleStyleFlatList,
  SimpleStyleScrollView,
  Surface,
  withTheme,
} from '@draftbit/ui';
import { useIsFocused } from '@react-navigation/native';
import { ActivityIndicator, Image, Text, View } from 'react-native';
import { Fetch } from 'react-request';
import * as GlobalStyles from '../GlobalStyles.js';
import * as DraftbitExampleDataApi from '../apis/DraftbitExampleDataApi.js';
import palettes from '../themes/palettes';
import Breakpoints from '../utils/Breakpoints';
import * as StyleSheet from '../utils/StyleSheet';
import imageSource from '../utils/imageSource';
import useWindowDimensions from '../utils/useWindowDimensions';

const CustomerListBlock = props => {
  const { theme } = props;
  const dimensions = useWindowDimensions();
  const [customerID, setCustomerID] = React.useState(0);

  return (
    <View
      style={StyleSheet.applyWidth(
        {
          alignItems: 'center',
          height: '100%',
          justifyContent: 'center',
          marginTop: '4%',
          paddingLeft: '2%',
          paddingRight: '2%',
        },
        dimensions.width
      )}
    >
      <SimpleStyleScrollView
        bounces={true}
        horizontal={false}
        keyboardShouldPersistTaps={'never'}
        nestedScrollEnabled={false}
        showsHorizontalScrollIndicator={true}
        showsVerticalScrollIndicator={true}
        style={StyleSheet.applyWidth({ width: '100%' }, dimensions.width)}
      >
        {/* Customers */}
        <DraftbitExampleDataApi.FetchUsersGET limit={10}>
          {({ loading, error, data, refetchUsers }) => {
            const customersData = data?.json;
            if (loading) {
              return <ActivityIndicator />;
            }

            if (error || data?.status < 200 || data?.status >= 300) {
              return <ActivityIndicator />;
            }

            return (
              <SimpleStyleFlatList
                data={customersData}
                horizontal={false}
                inverted={false}
                keyExtractor={(listData, index) => listData?.id}
                keyboardShouldPersistTaps={'never'}
                listKey={'jvHOrJN4'}
                nestedScrollEnabled={false}
                numColumns={1}
                onEndReachedThreshold={0.5}
                renderItem={({ item, index }) => {
                  const listData = item;
                  return (
                    <View
                      style={StyleSheet.applyWidth(
                        {
                          alignItems: 'center',
                          borderBottomWidth: 1,
                          justifyContent: 'center',
                          marginBottom: 10,
                          paddingBottom: 8,
                          width: '100%',
                        },
                        dimensions.width
                      )}
                    >
                      <Pressable
                        onPress={() => {
                          try {
                            setCustomerID(listData?.id);
                          } catch (err) {
                            console.error(err);
                          }
                        }}
                        style={StyleSheet.applyWidth(
                          { marginTop: 12, width: '100%' },
                          dimensions.width
                        )}
                      >
                        <Surface
                          elevation={0}
                          {...GlobalStyles.SurfaceStyles(theme)['Surface']
                            .props}
                          style={StyleSheet.applyWidth(
                            StyleSheet.compose(
                              GlobalStyles.SurfaceStyles(theme)['Surface']
                                .style,
                              {
                                alignItems: 'center',
                                borderRadius: 8,
                                flexDirection: 'row',
                                width: '100%',
                              }
                            ),
                            dimensions.width
                          )}
                        >
                          {/* image */}
                          <View
                            style={StyleSheet.applyWidth(
                              {
                                alignItems: 'center',
                                justifyContent: 'center',
                                padding: 2,
                              },
                              dimensions.width
                            )}
                          >
                            <Image
                              resizeMode={'cover'}
                              {...GlobalStyles.ImageStyles(theme)['Image']
                                .props}
                              source={imageSource(`${listData?.avatar}`)}
                              style={StyleSheet.applyWidth(
                                StyleSheet.compose(
                                  GlobalStyles.ImageStyles(theme)['Image']
                                    .style,
                                  { borderRadius: 24, height: 80, width: 80 }
                                ),
                                dimensions.width
                              )}
                            />
                          </View>

                          <View
                            style={StyleSheet.applyWidth(
                              { flexDirection: 'column', padding: 12 },
                              dimensions.width
                            )}
                          >
                            <Text
                              accessible={true}
                              selectable={false}
                              {...GlobalStyles.TextStyles(theme)['Text'].props}
                              style={StyleSheet.applyWidth(
                                StyleSheet.compose(
                                  GlobalStyles.TextStyles(theme)['Text'].style,
                                  {
                                    fontFamily: 'Poppins_600SemiBold',
                                    fontSize: 18,
                                  }
                                ),
                                dimensions.width
                              )}
                            >
                              {listData?.fullName}
                            </Text>
                            {/* Text 2 */}
                            <Text
                              accessible={true}
                              selectable={false}
                              {...GlobalStyles.TextStyles(theme)['Text'].props}
                              ellipsizeMode={'tail'}
                              style={StyleSheet.applyWidth(
                                GlobalStyles.TextStyles(theme)['Text'].style,
                                dimensions.width
                              )}
                            >
                              {'Phone: '}
                              {listData?.phone}
                            </Text>
                          </View>
                        </Surface>
                      </Pressable>
                    </View>
                  );
                }}
                showsHorizontalScrollIndicator={true}
                showsVerticalScrollIndicator={true}
              />
            );
          }}
        </DraftbitExampleDataApi.FetchUsersGET>
      </SimpleStyleScrollView>
    </View>
  );
};

export default withTheme(CustomerListBlock);
