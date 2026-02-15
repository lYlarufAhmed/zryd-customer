import React from 'react';
import { Checkbox, SimpleStyleScrollView, withTheme } from '@draftbit/ui';
import { Text, View } from 'react-native';
import * as GlobalStyles from '../GlobalStyles.js';
import palettes from '../themes/palettes';
import Breakpoints from '../utils/Breakpoints';
import * as StyleSheet from '../utils/StyleSheet';
import useWindowDimensions from '../utils/useWindowDimensions';

const defaultProps = {
  forRent: true,
  fullName: 'TEst',
  guardianFullName: '',
  guardianSignDate: '',
  hasGuardian: true,
  orderNumber: '',
  show_signature: false,
  signDate: false,
};

const AgreementBlock = props => {
  const { theme } = props;
  const dimensions = useWindowDimensions();
  const [checkboxValue, setCheckboxValue] = React.useState(false);

  return (
    <View
      style={StyleSheet.applyWidth(
        {
          alignItems: 'center',
          backgroundColor: palettes.Brand.Surface,
          paddingLeft: '3%',
          paddingRight: '3%',
        },
        dimensions.width
      )}
    >
      <SimpleStyleScrollView
        bounces={true}
        horizontal={false}
        keyboardShouldPersistTaps={'never'}
        nestedScrollEnabled={false}
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={true}
        style={StyleSheet.applyWidth(
          { marginBottom: 60, paddingBottom: 40 },
          dimensions.width
        )}
      >
        {/* Heading */}
        <Text
          accessible={true}
          selectable={false}
          {...GlobalStyles.TextStyles(theme)['Text'].props}
          style={StyleSheet.applyWidth(
            StyleSheet.compose(GlobalStyles.TextStyles(theme)['Text'].style, {
              fontFamily: 'Poppins_500Medium',
              fontSize: 21,
              textAlign: 'center',
            }),
            dimensions.width
          )}
        >
          {'PARTICIPANT AGREEMENT, RELEASE AND ASSUMPTION OF RISK'}
        </Text>

        <View style={StyleSheet.applyWidth({ flex: 1 }, dimensions.width)}>
          {/* Intro */}
          <Text
            accessible={true}
            selectable={false}
            {...GlobalStyles.TextStyles(theme)['Text'].props}
            style={StyleSheet.applyWidth(
              GlobalStyles.TextStyles(theme)['Text'].style,
              dimensions.width
            )}
          >
            {'In consideration of the services '}
            <Text
              accessible={true}
              selectable={false}
              {...GlobalStyles.TextStyles(theme)['Text'].props}
              style={StyleSheet.applyWidth(
                StyleSheet.compose(
                  GlobalStyles.TextStyles(theme)['Text'].style,
                  { fontFamily: 'Poppins_700Bold' }
                ),
                dimensions.width
              )}
              textBreakStrategy={'highQuality'}
            >
              {
                'RD&M Hospitality Group LLC, Escut Group, LLC, and Electric RYD, LLC'
              }
            </Text>
            {/* Text 2 */}
            <Text
              accessible={true}
              selectable={false}
              {...GlobalStyles.TextStyles(theme)['Text'].props}
              style={StyleSheet.applyWidth(
                GlobalStyles.TextStyles(theme)['Text'].style,
                dimensions.width
              )}
            >
              {
                ' of  their agents, owners, officers, volunteers, employees, and all other persons or entities acting in any capacity on their behalf (hereinafter collectively referred to   as '
              }
            </Text>
            {/* Text 3 */}
            <Text
              accessible={true}
              selectable={false}
              {...GlobalStyles.TextStyles(theme)['Text'].props}
              style={StyleSheet.applyWidth(
                StyleSheet.compose(
                  GlobalStyles.TextStyles(theme)['Text'].style,
                  { fontFamily: 'Poppins_700Bold' }
                ),
                dimensions.width
              )}
            >
              {'"ERYD"'}
            </Text>
            {/* Text 4 */}
            <Text
              accessible={true}
              selectable={false}
              {...GlobalStyles.TextStyles(theme)['Text'].props}
              style={StyleSheet.applyWidth(
                GlobalStyles.TextStyles(theme)['Text'].style,
                dimensions.width
              )}
            >
              {'), I hereby agree to   release, indemnify, and discharge '}
            </Text>
            {/* Text 5 */}
            <Text
              accessible={true}
              selectable={false}
              {...GlobalStyles.TextStyles(theme)['Text'].props}
              style={StyleSheet.applyWidth(
                StyleSheet.compose(
                  GlobalStyles.TextStyles(theme)['Text'].style,
                  { fontFamily: 'Poppins_700Bold' }
                ),
                dimensions.width
              )}
            >
              {'ERYD'}
            </Text>
            {/* Text 6 */}
            <Text
              accessible={true}
              selectable={false}
              {...GlobalStyles.TextStyles(theme)['Text'].props}
              style={StyleSheet.applyWidth(
                GlobalStyles.TextStyles(theme)['Text'].style,
                dimensions.width
              )}
            >
              {
                ', on behalf of myself, my spouse, my children, my parents, my heirs, assigns, personal representative and estate as follows:'
              }
            </Text>
          </Text>
          {/* Statements */}
          <View
            style={StyleSheet.applyWidth(
              { paddingTop: '3%' },
              dimensions.width
            )}
          >
            {/* Row */}
            <View
              style={StyleSheet.applyWidth(
                { flexDirection: 'row' },
                dimensions.width
              )}
            >
              <Text
                accessible={true}
                selectable={false}
                {...GlobalStyles.TextStyles(theme)['Text'].props}
                style={StyleSheet.applyWidth(
                  GlobalStyles.TextStyles(theme)['Text'].style,
                  dimensions.width
                )}
              >
                {'1.'}
              </Text>

              <Text
                accessible={true}
                selectable={false}
                {...GlobalStyles.TextStyles(theme)['Text'].props}
                style={StyleSheet.applyWidth(
                  StyleSheet.compose(
                    GlobalStyles.TextStyles(theme)['Text'].style,
                    { paddingLeft: 6 }
                  ),
                  dimensions.width
                )}
              >
                {
                  'I acknowledge that my participation in electric scooter/mobility activities entails known and unanticipated risks that could result in physical or emotional injury, paralysis, death, or damage to myself, to property, or to third parties.I understand that such risks simply cannot be eliminatedwithout jeopardizingtheessentialqualitiesof theactivity.'
                }
              </Text>
            </View>
            {/* Row */}
            <View
              style={StyleSheet.applyWidth(
                { paddingTop: '3%' },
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
                    { fontFamily: 'Poppins_700Bold' }
                  ),
                  dimensions.width
                )}
              >
                {'The risks include, among other things: '}
                {/* Text 2 */}
                <Text
                  accessible={true}
                  selectable={false}
                  {...GlobalStyles.TextStyles(theme)['Text'].props}
                  style={StyleSheet.applyWidth(
                    GlobalStyles.TextStyles(theme)['Text'].style,
                    dimensions.width
                  )}
                >
                  {
                    'accidents involving other scooters/mobility; collision with fixed or movable objects; injuries or accidents involving contact with the scooter; falls; the negligence of other operators of motor scooters, myself; or other persons who may be present; musculoskeletal injuries including head, neck, and back injuries; transmissible pathogen or disease; exhaustion; equipment failure; my own physical condition, and the physical exertion associated with this activity.'
                  }
                </Text>
              </Text>
            </View>
            {/* Text 3 */}
            <Text
              accessible={true}
              selectable={false}
              {...GlobalStyles.TextStyles(theme)['Text'].props}
              style={StyleSheet.applyWidth(
                StyleSheet.compose(
                  GlobalStyles.TextStyles(theme)['Text'].style,
                  { marginTop: '3%' }
                ),
                dimensions.width
              )}
            >
              {'Furthermore, '}
              <Text
                accessible={true}
                selectable={false}
                {...GlobalStyles.TextStyles(theme)['Text'].props}
                style={StyleSheet.applyWidth(
                  StyleSheet.compose(
                    GlobalStyles.TextStyles(theme)['Text'].style,
                    { fontFamily: 'Poppins_700Bold' }
                  ),
                  dimensions.width
                )}
              >
                {'ERYD '}
              </Text>
              {/* Text 2 */}
              <Text
                accessible={true}
                selectable={false}
                {...GlobalStyles.TextStyles(theme)['Text'].props}
                style={StyleSheet.applyWidth(
                  GlobalStyles.TextStyles(theme)['Text'].style,
                  dimensions.width
                )}
              >
                {
                  "personnel have difficult jobs to perform. They seek safety, but they are not infallible. They might be unaware of a participant's fitness or abilities.They might misjudge the weather or other environmental conditions. They may give incomplete warnings or instructions, and the equipment being used might malfunction."
                }
              </Text>
            </Text>

            <Text
              accessible={true}
              selectable={false}
              {...GlobalStyles.TextStyles(theme)['Text'].props}
              style={StyleSheet.applyWidth(
                StyleSheet.compose(
                  GlobalStyles.TextStyles(theme)['Text'].style,
                  { marginTop: '3%' }
                ),
                dimensions.width
              )}
            >
              {
                '2.I expressly agree and promise to accept and assume all of the risks existing in this activity.My participation in this activity is purely voluntary, and I elect to participate in spite of the risks.'
              }
            </Text>
            {/* Text 2 */}
            <Text
              accessible={true}
              selectable={false}
              {...GlobalStyles.TextStyles(theme)['Text'].props}
              style={StyleSheet.applyWidth(
                StyleSheet.compose(
                  GlobalStyles.TextStyles(theme)['Text'].style,
                  { fontFamily: 'Poppins_700Bold', marginTop: '3%' }
                ),
                dimensions.width
              )}
            >
              {'3. '}
              <Text
                accessible={true}
                selectable={false}
                {...GlobalStyles.TextStyles(theme)['Text'].props}
                style={StyleSheet.applyWidth(
                  StyleSheet.compose(
                    GlobalStyles.TextStyles(theme)['Text'].style,
                    {
                      fontFamily: 'Poppins_700Bold',
                      textDecorationLine: 'underline',
                    }
                  ),
                  dimensions.width
                )}
              >
                {
                  'Indemnity, release and hold harmless agreement in favor of ERYD.'
                }
              </Text>
              {/* Text 2 */}
              <Text
                accessible={true}
                selectable={false}
                {...GlobalStyles.TextStyles(theme)['Text'].props}
                style={StyleSheet.applyWidth(
                  StyleSheet.compose(
                    GlobalStyles.TextStyles(theme)['Text'].style,
                    { fontFamily: 'Poppins_700Bold' }
                  ),
                  dimensions.width
                )}
              >
                {
                  ' I hereby voluntarily release, forever discharge and agree to indemnify and hold harmless ERYD from any and all claims, demands, or causes of action based upon or arising out of injuries, including death, to persons, or damages to or destruction of property, sustained or alleged to have been sustained in connection with, arising out of, or in any way related to my participation in this activity or my use of ERYD’s equipment or facilities, including any such claims, demands or causes of action which are based or founded, in whole or in part, upon the alleged negligent acts or omissions of ERYD.'
                }
              </Text>
            </Text>
            {/* Text 4 */}
            <Text
              accessible={true}
              selectable={false}
              {...GlobalStyles.TextStyles(theme)['Text'].props}
              style={StyleSheet.applyWidth(
                StyleSheet.compose(
                  GlobalStyles.TextStyles(theme)['Text'].style,
                  { marginTop: '3%' }
                ),
                dimensions.width
              )}
            >
              {'4. Should '}
              <Text
                accessible={true}
                selectable={false}
                {...GlobalStyles.TextStyles(theme)['Text'].props}
                style={StyleSheet.applyWidth(
                  StyleSheet.compose(
                    GlobalStyles.TextStyles(theme)['Text'].style,
                    { fontFamily: 'Poppins_700Bold' }
                  ),
                  dimensions.width
                )}
              >
                {'ERYD'}
              </Text>
              {/* Text 2 */}
              <Text
                accessible={true}
                selectable={false}
                {...GlobalStyles.TextStyles(theme)['Text'].props}
                style={StyleSheet.applyWidth(
                  GlobalStyles.TextStyles(theme)['Text'].style,
                  dimensions.width
                )}
              >
                {
                  " or anyone acting on their behalf, be required to incur attorney's fees and costs to enforce this agreement, I agree to indemnify and hold them harmless for all such fees and costs."
                }
              </Text>
            </Text>
            {/* Text 5 */}
            <Text
              accessible={true}
              selectable={false}
              {...GlobalStyles.TextStyles(theme)['Text'].props}
              style={StyleSheet.applyWidth(
                StyleSheet.compose(
                  GlobalStyles.TextStyles(theme)['Text'].style,
                  { marginTop: '3%' }
                ),
                dimensions.width
              )}
            >
              {
                '5. I certify that I have adequate insurance to cover any injury or damage I may cause or suffer while participating, or else I agree to bear the costs of such injury or damage myself. I further certify that I am willing to assume the risk of any medical or physical condition I may have.'
              }
            </Text>
            {/* Text 6 */}
            <Text
              accessible={true}
              selectable={false}
              {...GlobalStyles.TextStyles(theme)['Text'].props}
              style={StyleSheet.applyWidth(
                StyleSheet.compose(
                  GlobalStyles.TextStyles(theme)['Text'].style,
                  { marginTop: '3%' }
                ),
                dimensions.width
              )}
            >
              {'6. In the event that I file a lawsuit against '}
              <Text
                accessible={true}
                selectable={false}
                {...GlobalStyles.TextStyles(theme)['Text'].props}
                style={StyleSheet.applyWidth(
                  StyleSheet.compose(
                    GlobalStyles.TextStyles(theme)['Text'].style,
                    { fontFamily: 'Poppins_700Bold' }
                  ),
                  dimensions.width
                )}
              >
                {'ERYD'}
              </Text>
              {/* Text 2 */}
              <Text
                accessible={true}
                selectable={false}
                {...GlobalStyles.TextStyles(theme)['Text'].props}
                style={StyleSheet.applyWidth(
                  GlobalStyles.TextStyles(theme)['Text'].style,
                  dimensions.width
                )}
              >
                {
                  ', I agree to do so solely in the state of Texas, and I further agree that the substantive law of that state shall apply in that action without regard to the conflict of law rules of that state. I agree that if any portion of this agreement is found to be void or unenforceable, the remaining document shall remain in full force and effect.'
                }
              </Text>
            </Text>
            {/* Text 7 */}
            <Text
              accessible={true}
              selectable={false}
              {...GlobalStyles.TextStyles(theme)['Text'].props}
              style={StyleSheet.applyWidth(
                StyleSheet.compose(
                  GlobalStyles.TextStyles(theme)['Text'].style,
                  { marginTop: '3%' }
                ),
                dimensions.width
              )}
            >
              {
                '7. If the damage insurance is selected, coverage is limited to the/a single rental unit only that the coverage was paid for to cover. Does not include any bodily harm or damage to any other objects or property other than the rental unit. If not selected, a minimum charge of $100 for any damage incurred will automatically be charged to the credit card on file up to the cost for a complete replacement of the renal unit.'
              }
            </Text>
            {/* Footer */}
            <Text
              accessible={true}
              selectable={false}
              {...GlobalStyles.TextStyles(theme)['Text'].props}
              style={StyleSheet.applyWidth(
                StyleSheet.compose(
                  GlobalStyles.TextStyles(theme)['Text'].style,
                  { fontFamily: 'Poppins_700Bold', marginTop: '6%' }
                ),
                dimensions.width
              )}
            >
              {
                'By signing this document, I acknowledge that if anyone is hurt or property is damaged during my participation in this activity, I may be found by a court of law to have waived my right to maintain a lawsuit against ERYD on the basis of any claim from which I have  released them herein. I also agree that this document is valid for subsequent visits and participation at ERYD. I further agree that I am responsible for ensuring everyone participating in the rental with me, either as a participant, source of funds, passenger, drivers license holder, or anyone else that is connected to me associated with this rental is aware of this waiver and agrees to all of these terms and conditions regardless of a signature present as I will be accepting responsibility for them and my acceptance of this waiver includes them unless they state they reject the waiver in writing and has informed a staff of ERYD. In conclusion, I am personally responsible for anyone associated with my rental and my signature includes their acceptance of the terms and conditions herein.\n\n\nI have had sufficient opportunity to read this entire document. I have read and understood it, and I agree to be bound by its terms.'
              }
            </Text>
            {/* Text 10 */}
            <>
              {props.forRent ?? defaultProps.forRent ? null : (
                <Text
                  accessible={true}
                  selectable={false}
                  {...GlobalStyles.TextStyles(theme)['Text'].props}
                  style={StyleSheet.applyWidth(
                    StyleSheet.compose(
                      GlobalStyles.TextStyles(theme)['Text'].style,
                      { fontFamily: 'Poppins_700Bold', marginTop: '3%' }
                    ),
                    dimensions.width
                  )}
                >
                  {'Name: '}
                  {props.fullName ?? defaultProps.fullName}
                  {'                                     \nSign Date: '}
                  {props.signDate ?? defaultProps.signDate}
                </Text>
              )}
            </>
            {/* for rent */}
            <>
              {!(props.forRent ?? defaultProps.forRent) ? null : (
                <View>
                  {/* Row */}
                  <View
                    style={StyleSheet.applyWidth(
                      {
                        alignItems: 'flex-start',
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        marginTop: '4%',
                      },
                      dimensions.width
                    )}
                  >
                    {/* Text 8 */}
                    <Text
                      accessible={true}
                      selectable={false}
                      {...GlobalStyles.TextStyles(theme)['Text'].props}
                      style={StyleSheet.applyWidth(
                        StyleSheet.compose(
                          GlobalStyles.TextStyles(theme)['Text'].style,
                          { fontFamily: 'Poppins_700Bold' }
                        ),
                        dimensions.width
                      )}
                    >
                      {'Name: '}
                      {props.fullName ?? defaultProps.fullName}
                      {'                                     \nSign Date: '}
                      {props.signDate ?? defaultProps.signDate}
                    </Text>
                  </View>
                  {/* Parent section */}
                  <>
                    {!(props.hasGuardian ?? defaultProps.hasGuardian) ? null : (
                      <View>
                        <Text
                          accessible={true}
                          selectable={false}
                          {...GlobalStyles.TextStyles(theme)['Text'].props}
                          style={StyleSheet.applyWidth(
                            StyleSheet.compose(
                              GlobalStyles.TextStyles(theme)['Text'].style,
                              {
                                fontFamily: 'Poppins_700Bold',
                                fontSize: 16,
                                marginTop: '4%',
                              }
                            ),
                            dimensions.width
                          )}
                        >
                          {
                            "PARENT'S OR GUARDIAN'S ADDITIONAL INDEMNIFICATION (Must be completed for participants under the age of 18)"
                          }
                        </Text>

                        <View>
                          <Text
                            accessible={true}
                            selectable={false}
                            {...GlobalStyles.TextStyles(theme)['Text'].props}
                            style={StyleSheet.applyWidth(
                              StyleSheet.compose(
                                GlobalStyles.TextStyles(theme)['Text'].style,
                                { fontFamily: 'Poppins_700Bold' }
                              ),
                              dimensions.width
                            )}
                          >
                            {'Parent or Guardian: '}
                            {props.guardianFullName ??
                              defaultProps.guardianFullName}
                          </Text>
                          {/* Text 2 */}
                          <Text
                            accessible={true}
                            selectable={false}
                            {...GlobalStyles.TextStyles(theme)['Text'].props}
                            style={StyleSheet.applyWidth(
                              StyleSheet.compose(
                                GlobalStyles.TextStyles(theme)['Text'].style,
                                { fontFamily: 'Poppins_700Bold' }
                              ),
                              dimensions.width
                            )}
                          >
                            {'Sign Date: '}
                            {props.guardianSignDate ??
                              defaultProps.guardianSignDate}
                          </Text>
                        </View>
                        {/* Text 2 */}
                        <Text
                          accessible={true}
                          selectable={false}
                          {...GlobalStyles.TextStyles(theme)['Text'].props}
                          style={StyleSheet.applyWidth(
                            StyleSheet.compose(
                              GlobalStyles.TextStyles(theme)['Text'].style,
                              { marginTop: '4%' }
                            ),
                            dimensions.width
                          )}
                        >
                          {'In consideration of '}
                          <Text
                            accessible={true}
                            selectable={false}
                            {...GlobalStyles.TextStyles(theme)['Text'].props}
                            style={StyleSheet.applyWidth(
                              StyleSheet.compose(
                                GlobalStyles.TextStyles(theme)['Text'].style,
                                { fontFamily: 'Poppins_700Bold' }
                              ),
                              dimensions.width
                            )}
                          >
                            {props.fullName ?? defaultProps.fullName}{' '}
                          </Text>
                          {/* Text 2 */}
                          <Text
                            accessible={true}
                            selectable={false}
                            {...GlobalStyles.TextStyles(theme)['Text'].props}
                            style={StyleSheet.applyWidth(
                              GlobalStyles.TextStyles(theme)['Text'].style,
                              dimensions.width
                            )}
                          >
                            {
                              '("Minor") being permitted by ERYD to participate in its activities and to use its equipment and facilities, I further agree to indemnify and hold harmless ERYD from any and all claims which are brought by, or on behalf of Minor, and which are in any way connected with such use or participation by Minor.'
                            }
                          </Text>
                        </Text>
                      </View>
                    )}
                  </>
                </View>
              )}
            </>
          </View>
        </View>
      </SimpleStyleScrollView>
    </View>
  );
};

export default withTheme(AgreementBlock);
